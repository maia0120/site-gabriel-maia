/**
 * AGENDA DE REUNIÕES — GMA Soluções Digitais
 * Back-end em Google Apps Script, ligado a uma planilha do Google.
 *
 * Este arquivo NÃO tem senha nem link do Meet. Eles ficam nas
 * "Propriedades do script" (Configurações do projeto, no Apps Script):
 *   ADMIN_SENHA  -> senha do painel /agenda/admin.html
 *   MEET_LINK    -> link fixo da sua sala do Google Meet
 *   EMAIL_AVISO  -> (opcional) e-mail que recebe os avisos; se vazio, usa o da conta
 *
 * Primeira vez: rode a função configurarPlanilha() uma vez pelo editor.
 * As regras (dias, horários, duração, limites) ficam na aba "Config" da planilha.
 */

var FUSO = 'America/Sao_Paulo';
var OFFSET_MIN = -180; // horário de Brasília (sem horário de verão desde 2019)
var ABA_AG = 'Agendamentos';
var ABA_CFG = 'Config';
var ABA_BL = 'Bloqueios';
var CAB_AG = ['codigo', 'status', 'data', 'hora', 'nome', 'whatsapp', 'assunto', 'remarcacoes', 'criado_em', 'atualizado_em', 'cancelado_por'];
var CAB_BL = ['data', 'hora_inicio', 'hora_fim', 'motivo'];
var CONFIG_PADRAO = [
  ['dias_semana', 'seg,ter,qua,qui,sex', 'Dias com reunião. Use: dom,seg,ter,qua,qui,sex,sab'],
  ['hora_inicio', '09:00', 'Primeiro horário do dia'],
  ['hora_fim', '18:00', 'A reunião precisa terminar até este horário'],
  ['duracao_min', '30', 'Duração de cada reunião, em minutos'],
  ['intervalo_min', '15', 'Folga entre uma reunião e a próxima, em minutos'],
  ['pausa_inicio', '12:00', 'Início da pausa (ex.: almoço). Deixe vazio para não ter pausa'],
  ['pausa_fim', '13:00', 'Fim da pausa'],
  ['antecedencia_horas', '24', 'Antecedência mínima para marcar (horas)'],
  ['prazo_alteracao_horas', '24', 'O cliente só remarca ou cancela até estas horas antes da reunião'],
  ['dias_a_frente', '30', 'Quantos dias à frente aparecem na agenda'],
  ['max_por_dia', '4', 'Máximo de reuniões no mesmo dia'],
  ['max_remarcacoes', '2', 'Quantas vezes o cliente pode remarcar a mesma reunião'],
  ['avisar_email', 'sim', 'Receber e-mail a cada agendamento, remarcação ou cancelamento (sim/não)']
];
var DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
var ALFABETO_CODIGO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // sem I, O, 0 e 1 (evita confusão)

/* =====================================================================
 * REGRAS (funções puras: não acessam planilha, dá para testar no Node)
 * ===================================================================== */

function erroUsuario(msg) { return { usuario: true, msg: msg }; }

function pad2(n) { return (n < 10 ? '0' : '') + n; }

/** "9:00", "09:00:00", "9h", "9h30" -> minutos do dia; inválido -> null */
function horaParaMin(txt) {
  var m = String(txt || '').trim().toLowerCase().match(/^(\d{1,2})\s*[:h]\s*(\d{2})?(?::\d{2})?$/);
  if (!m) return null;
  var h = +m[1], mi = m[2] ? +m[2] : 0;
  if (h > 24 || mi > 59 || h * 60 + mi > 1440) return null;
  return h * 60 + mi;
}
function minParaHora(min) { return pad2(Math.floor(min / 60)) + ':' + pad2(min % 60); }

/** "2026-12-10" ou "10/12/2026" -> "2026-12-10"; inválido -> null */
function normalizarData(txt) {
  var s = String(txt || '').trim(), y, mo, d, m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
  else return null;
  var t = new Date(Date.UTC(y, mo - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== mo - 1 || t.getUTCDate() !== d) return null;
  return y + '-' + pad2(mo) + '-' + pad2(d);
}
function dataParaBr(iso) { var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }

/** Data + hora de Brasília -> instante (ms) */
function instante(data, hora) {
  var p = data.split('-');
  return Date.UTC(+p[0], +p[1] - 1, +p[2], 0, horaParaMin(hora)) - OFFSET_MIN * 60000;
}
/** Instante (ms) -> { data, hora } em Brasília */
function localDe(ms) {
  var t = new Date(ms + OFFSET_MIN * 60000);
  return {
    data: t.getUTCFullYear() + '-' + pad2(t.getUTCMonth() + 1) + '-' + pad2(t.getUTCDate()),
    hora: pad2(t.getUTCHours()) + ':' + pad2(t.getUTCMinutes())
  };
}
function somarDias(data, n) {
  var p = data.split('-');
  var t = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
  return t.getUTCFullYear() + '-' + pad2(t.getUTCMonth() + 1) + '-' + pad2(t.getUTCDate());
}
function diaDaSemana(data) { var p = data.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay(); }
/** Segunda-feira da semana (semana de segunda a domingo) */
function inicioDaSemana(data) { var w = diaDaSemana(data); return somarDias(data, w === 0 ? -6 : 1 - w); }

/** Lê as linhas [chave, valor] da aba Config e completa com os valores padrão */
function lerConfig(pares) {
  var bruto = {};
  CONFIG_PADRAO.forEach(function (l) { bruto[l[0]] = l[1]; });
  (pares || []).forEach(function (l) {
    var k = String(l[0] || '').trim();
    if (k && bruto.hasOwnProperty(k)) bruto[k] = String(l[1] == null ? '' : l[1]).trim();
  });
  function num(k, min, max) {
    var v = parseInt(bruto[k], 10), pad = parseInt(CONFIG_PADRAO.filter(function (l) { return l[0] === k; })[0][1], 10);
    if (isNaN(v) || v < min || v > max) v = pad;
    return v;
  }
  function hora(k, padrao) { var v = horaParaMin(bruto[k]); return v == null ? padrao : v; }
  var dias = String(bruto.dias_semana).toLowerCase().split(/[\s,;]+/).map(function (d) {
    return DIAS.indexOf(d.normalize ? d.normalize('NFD').replace(/[̀-ͯ]/g, '').slice(0, 3) : d.slice(0, 3));
  }).filter(function (i) { return i >= 0; });
  var pi = horaParaMin(bruto.pausa_inicio), pf = horaParaMin(bruto.pausa_fim);
  return {
    dias: dias,
    inicio: hora('hora_inicio', 540),
    fim: hora('hora_fim', 1080),
    duracao: num('duracao_min', 5, 480),
    intervalo: num('intervalo_min', 0, 480),
    pausaInicio: (pi != null && pf != null && pf > pi) ? pi : null,
    pausaFim: (pi != null && pf != null && pf > pi) ? pf : null,
    antecedencia: num('antecedencia_horas', 0, 24 * 60),
    prazoAlteracao: num('prazo_alteracao_horas', 0, 24 * 60),
    diasAFrente: num('dias_a_frente', 1, 365),
    maxPorDia: num('max_por_dia', 1, 100),
    maxRemarcacoes: num('max_remarcacoes', 0, 100),
    avisarEmail: /^s/i.test(bruto.avisar_email)
  };
}

/** Horários de início possíveis em um dia (sem olhar ocupação) */
function horariosDoDia(cfg) {
  var lista = [], t = cfg.inicio, passo = cfg.duracao + cfg.intervalo;
  while (t + cfg.duracao <= cfg.fim) {
    if (cfg.pausaInicio != null && t < cfg.pausaFim && t + cfg.duracao > cfg.pausaInicio) { t = cfg.pausaFim; continue; }
    lista.push(minParaHora(t));
    t += passo;
  }
  return lista;
}

/** Bloqueio: { data, hora_inicio, hora_fim }. Sem horas = dia inteiro. */
function estaBloqueado(data, hora, cfg, bloqueios) {
  var ini = horaParaMin(hora), fim = ini + cfg.duracao;
  return (bloqueios || []).some(function (b) {
    if (normalizarData(b.data) !== data) return false;
    var bi = horaParaMin(b.hora_inicio), bf = horaParaMin(b.hora_fim);
    if (bi == null && bf == null) return true;
    if (bi == null) bi = 0;
    if (bf == null) bf = 1440;
    return ini < bf && fim > bi;
  });
}

function ativos(ags) { return (ags || []).filter(function (a) { return a.status === 'confirmado'; }); }

/** Devolve mensagem de erro (texto) ou null se o horário pode ser usado */
function validarHorario(data, hora, cfg, ags, bloqueios, agoraMs, ignorarCodigo) {
  data = normalizarData(data);
  if (!data || horaParaMin(hora) == null) return 'Escolha um dia e um horário.';
  hora = minParaHora(horaParaMin(hora));
  if (cfg.dias.indexOf(diaDaSemana(data)) < 0) return 'Não há reuniões neste dia da semana.';
  if (horariosDoDia(cfg).indexOf(hora) < 0) return 'Este horário não faz parte da agenda.';
  var ms = instante(data, hora);
  if (ms < agoraMs + cfg.antecedencia * 3600000) return 'Este horário precisa ser marcado com pelo menos ' + cfg.antecedencia + ' horas de antecedência.';
  var limite = somarDias(localDe(agoraMs).data, cfg.diasAFrente);
  if (data > limite) return 'A agenda está aberta só até ' + dataParaBr(limite) + '.';
  if (estaBloqueado(data, hora, cfg, bloqueios)) return 'Este horário não está disponível.';
  var outros = ativos(ags).filter(function (a) { return a.codigo !== ignorarCodigo; });
  if (outros.some(function (a) { return a.data === data && a.hora === hora; })) return 'Este horário acabou de ser ocupado. Escolha outro.';
  if (outros.filter(function (a) { return a.data === data; }).length >= cfg.maxPorDia) return 'Este dia já está com a agenda cheia. Escolha outro dia.';
  return null;
}

/** Lista os dias com horários livres: [{ data, horas: [...] }] */
function horariosDisponiveis(cfg, ags, bloqueios, agoraMs, ignorarCodigo) {
  var hoje = localDe(agoraMs).data, dias = [], todos = horariosDoDia(cfg);
  for (var i = 0; i <= cfg.diasAFrente; i++) {
    var d = somarDias(hoje, i);
    var livres = todos.filter(function (h) { return !validarHorario(d, h, cfg, ags, bloqueios, agoraMs, ignorarCodigo); });
    if (livres.length) dias.push({ data: d, horas: livres });
  }
  return dias;
}

/** Regra de 1 reunião por semana para o mesmo WhatsApp. Devolve o agendamento que impede, ou null. */
function reuniaoNaSemana(ags, whatsapp, data, ignorarCodigo) {
  var semana = inicioDaSemana(data);
  return ativos(ags).filter(function (a) {
    return a.codigo !== ignorarCodigo && a.whatsapp === whatsapp && inicioDaSemana(a.data) === semana;
  })[0] || null;
}

/** O cliente pode remarcar/cancelar? Devolve { pode, motivo } */
function podeAlterar(ag, cfg, agoraMs) {
  if (!ag || ag.status !== 'confirmado') return { pode: false, motivo: 'Esta reunião foi cancelada.' };
  var ms = instante(ag.data, ag.hora);
  if (ms <= agoraMs) return { pode: false, motivo: 'Esta reunião já aconteceu.' };
  if (ms - agoraMs < cfg.prazoAlteracao * 3600000) {
    return { pode: false, motivo: 'Faltam menos de ' + cfg.prazoAlteracao + ' horas para a reunião. Para mudar alguma coisa, fale com o Gabriel pelo WhatsApp.' };
  }
  return { pode: true, motivo: '' };
}

function normalizarCodigo(txt) { return String(txt || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function codigoValido(c) { return new RegExp('^[' + ALFABETO_CODIGO + ']{6}$').test(c); }

/** Gera um código de 6 caracteres que ainda não existe. rnd: função como Math.random */
function gerarCodigo(existentes, rnd) {
  rnd = rnd || Math.random;
  var usados = {};
  (existentes || []).forEach(function (c) { usados[c] = true; });
  for (var tentativa = 0; tentativa < 200; tentativa++) {
    var c = '';
    for (var i = 0; i < 6; i++) c += ALFABETO_CODIGO.charAt(Math.floor(rnd() * ALFABETO_CODIGO.length));
    if (!usados[c]) return c;
  }
  throw new Error('Não foi possível gerar um código novo.');
}

/** Tira caracteres que fariam a planilha tratar o texto como fórmula */
function limparTexto(txt, max) {
  return String(txt == null ? '' : txt).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().replace(/^[=+\-@\s]+/, '').slice(0, max);
}
function normalizarWhats(txt) {
  var d = String(txt || '').replace(/\D/g, '');
  if (d.length === 10 || d.length === 11) d = '55' + d;
  return d;
}

/** Valida nome, WhatsApp e assunto. Devolve { erro } ou { nome, whatsapp, assunto } */
function validarDados(dados) {
  var nome = limparTexto(dados.nome, 80);
  var whatsapp = normalizarWhats(dados.whatsapp);
  var assunto = limparTexto(dados.assunto, 500);
  if (nome.length < 2) return { erro: 'Preencha o seu nome.' };
  if (!/^55\d{10,11}$/.test(whatsapp)) return { erro: 'Confira o seu WhatsApp, com DDD. Ex.: (11) 91234-5678.' };
  return { nome: nome, whatsapp: whatsapp, assunto: assunto };
}

/* =====================================================================
 * PLANILHA
 * ===================================================================== */

function planilha() { return SpreadsheetApp.getActiveSpreadsheet(); }

function abaObrigatoria(nome) {
  var sh = planilha().getSheetByName(nome);
  if (!sh) throw erroUsuario('A agenda ainda não foi configurada (falta a aba "' + nome + '").');
  return sh;
}

function lerLinhas(nome) {
  var sh = abaObrigatoria(nome);
  var v = sh.getDataRange().getDisplayValues();
  return { sh: sh, linhas: v.slice(1) };
}

function lerAgendamentos() {
  var r = lerLinhas(ABA_AG);
  return r.linhas.map(function (l, i) {
    var o = { _linha: i + 2 };
    CAB_AG.forEach(function (k, j) { o[k] = String(l[j] == null ? '' : l[j]).trim(); });
    o.data = normalizarData(o.data) || o.data;
    var hm = horaParaMin(o.hora); if (hm != null) o.hora = minParaHora(hm);
    o.remarcacoes = parseInt(o.remarcacoes, 10) || 0;
    return o;
  }).filter(function (o) { return o.codigo; });
}

function lerBloqueios() {
  var r = lerLinhas(ABA_BL);
  return r.linhas.map(function (l, i) {
    return { _linha: i + 2, data: String(l[0] || '').trim(), hora_inicio: String(l[1] || '').trim(), hora_fim: String(l[2] || '').trim(), motivo: String(l[3] || '').trim() };
  }).filter(function (b) { return normalizarData(b.data); });
}

function lerCfg() { return lerConfig(lerLinhas(ABA_CFG).linhas); }

function linhaDe(ag) { return CAB_AG.map(function (k) { return ag[k] == null ? '' : String(ag[k]); }); }

function gravarAgendamento(ag) {
  var sh = abaObrigatoria(ABA_AG);
  var linha = ag._linha || sh.getLastRow() + 1;
  sh.getRange(linha, 1, 1, CAB_AG.length).setNumberFormat('@').setValues([linhaDe(ag)]);
}

function agoraTexto() { var l = localDe(Date.now()); return dataParaBr(l.data) + ' ' + l.hora; }

function prop(nome) { return String(PropertiesService.getScriptProperties().getProperty(nome) || '').trim(); }

/** Rode UMA vez pelo editor do Apps Script: cria as abas e a configuração padrão. */
function configurarPlanilha() {
  var ss = planilha();
  function aba(nome, cab) {
    var sh = ss.getSheetByName(nome) || ss.insertSheet(nome);
    sh.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight('bold');
    sh.getRange(1, 1, 1000, cab.length).setNumberFormat('@');
    sh.setFrozenRows(1);
    return sh;
  }
  aba(ABA_AG, CAB_AG);
  aba(ABA_BL, CAB_BL);
  var cfg = aba(ABA_CFG, ['chave', 'valor', 'explicação']);
  var atuais = cfg.getDataRange().getDisplayValues().slice(1).map(function (l) { return l[0]; });
  CONFIG_PADRAO.forEach(function (l) {
    if (atuais.indexOf(l[0]) < 0) cfg.getRange(cfg.getLastRow() + 1, 1, 1, 3).setNumberFormat('@').setValues([l]);
  });
  try { ss.setSpreadsheetTimeZone(FUSO); } catch (e) {}
  return 'Planilha pronta.';
}

/* =====================================================================
 * AVISOS POR E-MAIL (para o Gabriel)
 * ===================================================================== */

function avisar(cfg, titulo, ag, extra) {
  if (!cfg.avisarEmail) return;
  try {
    var para = prop('EMAIL_AVISO') || Session.getEffectiveUser().getEmail();
    if (!para) return;
    var corpo = titulo + '\n\n' +
      'Quando: ' + dataParaBr(ag.data) + ' às ' + ag.hora + ' (horário de Brasília)\n' +
      'Nome: ' + ag.nome + '\n' +
      'WhatsApp: https://wa.me/' + ag.whatsapp + '\n' +
      'Assunto: ' + (ag.assunto || '-') + '\n' +
      'Código: ' + ag.codigo + '\n' + (extra ? '\n' + extra + '\n' : '');
    MailApp.sendEmail(para, '[Agenda] ' + titulo + ' - ' + dataParaBr(ag.data) + ' ' + ag.hora, corpo);
  } catch (e) { console.error('Falha ao enviar e-mail: ' + e); }
}

/* =====================================================================
 * AÇÕES
 * ===================================================================== */

function publico(ag, cfg, agoraMs) {
  var p = podeAlterar(ag, cfg, agoraMs);
  return {
    codigo: ag.codigo, status: ag.status, data: ag.data, hora: ag.hora, nome: ag.nome,
    duracao: cfg.duracao, prazoAlteracao: cfg.prazoAlteracao, podeAlterar: p.pode, motivo: p.motivo,
    remarcacoesRestantes: Math.max(0, cfg.maxRemarcacoes - ag.remarcacoes)
  };
}

function buscarPorCodigo(ags, codigoBruto) {
  var c = normalizarCodigo(codigoBruto);
  if (!codigoValido(c)) throw erroUsuario('Código inválido. Ele tem 6 letras e números, como K7M3PQ.');
  var ag = ags.filter(function (a) { return a.codigo === c; })[0];
  if (!ag) throw erroUsuario('Não encontramos nenhuma reunião com este código. Confira e tente de novo.');
  return ag;
}

function acaoHorarios(d) {
  var cfg = lerCfg(), agora = Date.now(), ignorar = '';
  if (d.codigo) ignorar = normalizarCodigo(d.codigo);
  return { ok: true, duracao: cfg.duracao, dias: horariosDisponiveis(cfg, lerAgendamentos(), lerBloqueios(), agora, ignorar) };
}

function acaoMarcar(d) {
  if (d.site) throw erroUsuario('Não foi possível concluir.'); // campo-isca contra robôs
  var dados = validarDados(d);
  if (dados.erro) throw erroUsuario(dados.erro);
  var cfg = lerCfg(), ags = lerAgendamentos(), agora = Date.now();
  var erro = validarHorario(d.data, d.hora, cfg, ags, lerBloqueios(), agora, '');
  if (erro) throw erroUsuario(erro);
  var data = normalizarData(d.data), hora = minParaHora(horaParaMin(d.hora));
  var mesma = reuniaoNaSemana(ags, dados.whatsapp, data, '');
  if (mesma) throw erroUsuario('Você já tem uma reunião marcada nessa semana (' + dataParaBr(mesma.data) + ' às ' + mesma.hora + '). Se quiser mudar o horário, use "Já tenho um código" para remarcar.');
  var ag = {
    codigo: gerarCodigo(ags.map(function (a) { return a.codigo; })),
    status: 'confirmado', data: data, hora: hora, nome: dados.nome, whatsapp: dados.whatsapp,
    assunto: dados.assunto, remarcacoes: 0, criado_em: agoraTexto(), atualizado_em: agoraTexto(), cancelado_por: ''
  };
  gravarAgendamento(ag);
  avisar(cfg, 'Nova reunião marcada', ag);
  return { ok: true, agendamento: publico(ag, cfg, agora), meet: prop('MEET_LINK') };
}

function acaoConsultar(d) {
  var cfg = lerCfg(), ag = buscarPorCodigo(lerAgendamentos(), d.codigo), agora = Date.now();
  var p = publico(ag, cfg, agora);
  return { ok: true, agendamento: p, meet: ag.status === 'confirmado' && instante(ag.data, ag.hora) > agora - 3600000 ? prop('MEET_LINK') : '' };
}

function acaoRemarcar(d) {
  var cfg = lerCfg(), ags = lerAgendamentos(), agora = Date.now();
  var ag = buscarPorCodigo(ags, d.codigo);
  var p = podeAlterar(ag, cfg, agora);
  if (!p.pode) throw erroUsuario(p.motivo);
  if (ag.remarcacoes >= cfg.maxRemarcacoes) throw erroUsuario('Esta reunião já foi remarcada o máximo de vezes permitido. Para mudar de novo, fale com o Gabriel pelo WhatsApp.');
  var data = normalizarData(d.data), hora = horaParaMin(d.hora) == null ? '' : minParaHora(horaParaMin(d.hora));
  if (data === ag.data && hora === ag.hora) throw erroUsuario('Escolha um horário diferente do atual.');
  var erro = validarHorario(d.data, d.hora, cfg, ags, lerBloqueios(), agora, ag.codigo);
  if (erro) throw erroUsuario(erro);
  var mesma = reuniaoNaSemana(ags, ag.whatsapp, data, ag.codigo);
  if (mesma) throw erroUsuario('Você já tem outra reunião marcada nessa semana (' + dataParaBr(mesma.data) + ' às ' + mesma.hora + ').');
  var antes = dataParaBr(ag.data) + ' às ' + ag.hora;
  ag.data = data; ag.hora = hora; ag.remarcacoes += 1; ag.atualizado_em = agoraTexto();
  gravarAgendamento(ag);
  avisar(cfg, 'Reunião remarcada', ag, 'Horário anterior: ' + antes);
  return { ok: true, agendamento: publico(ag, cfg, agora), meet: prop('MEET_LINK') };
}

function acaoCancelar(d) {
  var cfg = lerCfg(), ags = lerAgendamentos(), agora = Date.now();
  var ag = buscarPorCodigo(ags, d.codigo);
  var p = podeAlterar(ag, cfg, agora);
  if (!p.pode) throw erroUsuario(p.motivo);
  ag.status = 'cancelado'; ag.cancelado_por = 'cliente'; ag.atualizado_em = agoraTexto();
  gravarAgendamento(ag);
  avisar(cfg, 'Reunião cancelada pelo cliente', ag);
  return { ok: true, agendamento: publico(ag, cfg, agora) };
}

/* ----- Administração (precisa da senha ADMIN_SENHA) ----- */

function conferirSenha(senha) {
  var certa = prop('ADMIN_SENHA');
  if (!certa) throw erroUsuario('A senha do painel ainda não foi configurada nas Propriedades do script (ADMIN_SENHA).');
  var s = String(senha || ''), dif = s.length ^ certa.length;
  for (var i = 0; i < Math.min(s.length, certa.length); i++) dif |= s.charCodeAt(i) ^ certa.charCodeAt(i);
  if (dif !== 0) {
    try { Utilities.sleep(1500); } catch (e) {}
    throw erroUsuario('Senha incorreta.');
  }
}

function acaoAdminListar(d) {
  conferirSenha(d.senha);
  var cfg = lerCfg(), agora = Date.now();
  var ags = lerAgendamentos().map(function (a) {
    return {
      codigo: a.codigo, status: a.status, data: a.data, hora: a.hora, nome: a.nome, whatsapp: a.whatsapp,
      assunto: a.assunto, remarcacoes: a.remarcacoes, criado_em: a.criado_em, cancelado_por: a.cancelado_por,
      passou: instante(a.data, a.hora) + cfg.duracao * 60000 < agora
    };
  }).sort(function (a, b) { return (a.data + a.hora) < (b.data + b.hora) ? -1 : 1; });
  var bls = lerBloqueios().map(function (b) { return { linha: b._linha, data: normalizarData(b.data), hora_inicio: b.hora_inicio, hora_fim: b.hora_fim, motivo: b.motivo }; })
    .sort(function (a, b) { return a.data < b.data ? -1 : 1; });
  return {
    ok: true, agendamentos: ags, bloqueios: bls, meetConfigurado: !!prop('MEET_LINK'),
    config: { duracao: cfg.duracao, dias: cfg.dias.map(function (i) { return DIAS[i]; }), inicio: minParaHora(cfg.inicio), fim: minParaHora(cfg.fim), maxPorDia: cfg.maxPorDia }
  };
}

function acaoAdminCancelar(d) {
  conferirSenha(d.senha);
  var cfg = lerCfg(), ag = buscarPorCodigo(lerAgendamentos(), d.codigo);
  if (ag.status !== 'confirmado') throw erroUsuario('Esta reunião já estava cancelada.');
  ag.status = 'cancelado'; ag.cancelado_por = 'admin'; ag.atualizado_em = agoraTexto();
  gravarAgendamento(ag);
  return { ok: true };
}

function acaoAdminBloquear(d) {
  conferirSenha(d.senha);
  var data = normalizarData(d.data);
  if (!data) throw erroUsuario('Escolha a data do bloqueio.');
  var hi = String(d.hora_inicio || '').trim(), hf = String(d.hora_fim || '').trim();
  if ((hi || hf) && (horaParaMin(hi) == null || horaParaMin(hf) == null || horaParaMin(hf) <= horaParaMin(hi))) {
    throw erroUsuario('Para bloquear só uma parte do dia, preencha o início e o fim (o fim depois do início). Para o dia inteiro, deixe os dois vazios.');
  }
  var sh = abaObrigatoria(ABA_BL);
  sh.getRange(sh.getLastRow() + 1, 1, 1, CAB_BL.length).setNumberFormat('@')
    .setValues([[data, hi ? minParaHora(horaParaMin(hi)) : '', hf ? minParaHora(horaParaMin(hf)) : '', limparTexto(d.motivo, 120)]]);
  return { ok: true };
}

function acaoAdminDesbloquear(d) {
  conferirSenha(d.senha);
  var b = lerBloqueios().filter(function (x) { return x._linha === Number(d.linha) && normalizarData(x.data) === d.data; })[0];
  if (!b) throw erroUsuario('Este bloqueio não foi encontrado. Atualize a página e tente de novo.');
  abaObrigatoria(ABA_BL).deleteRow(b._linha);
  return { ok: true };
}

var ACOES = {
  horarios: { fn: acaoHorarios },
  marcar: { fn: acaoMarcar, trava: true },
  consultar: { fn: acaoConsultar },
  remarcar: { fn: acaoRemarcar, trava: true },
  cancelar: { fn: acaoCancelar, trava: true },
  admin_listar: { fn: acaoAdminListar },
  admin_cancelar: { fn: acaoAdminCancelar, trava: true },
  admin_bloquear: { fn: acaoAdminBloquear, trava: true },
  admin_desbloquear: { fn: acaoAdminDesbloquear, trava: true }
};

/** Processa um pedido (objeto) e devolve a resposta (objeto) */
function processar(d) {
  d = d || {};
  var acao = ACOES[d.acao];
  if (!acao) return { ok: false, erro: 'Ação desconhecida.' };
  var lock = null;
  try {
    if (acao.trava) { lock = LockService.getScriptLock(); lock.waitLock(20000); }
    return acao.fn(d);
  } catch (e) {
    if (e && e.usuario) return { ok: false, erro: e.msg };
    console.error(e && e.stack ? e.stack : e);
    return { ok: false, erro: 'Algo deu errado do nosso lado. Tente de novo em instantes ou fale pelo WhatsApp.' };
  } finally {
    if (lock) { try { lock.releaseLock(); } catch (e) {} }
  }
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e && e.postData ? e.postData.contents : '{}'); }
  catch (err) { return responder({ ok: false, erro: 'Pedido inválido.' }); }
  return responder(processar(d));
}

/** Abrir a URL do App da Web no navegador mostra este teste */
function doGet() {
  return responder({ ok: true, servico: 'Agenda GMA Soluções Digitais', mensagem: 'O back-end da agenda está funcionando.' });
}

/* Permite testar as regras no Node (no Apps Script, "module" não existe e isto é ignorado) */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    horaParaMin: horaParaMin, minParaHora: minParaHora, normalizarData: normalizarData, instante: instante, localDe: localDe,
    somarDias: somarDias, diaDaSemana: diaDaSemana, inicioDaSemana: inicioDaSemana, lerConfig: lerConfig,
    horariosDoDia: horariosDoDia, estaBloqueado: estaBloqueado, validarHorario: validarHorario,
    horariosDisponiveis: horariosDisponiveis, reuniaoNaSemana: reuniaoNaSemana, podeAlterar: podeAlterar,
    normalizarCodigo: normalizarCodigo, codigoValido: codigoValido, gerarCodigo: gerarCodigo,
    validarDados: validarDados, limparTexto: limparTexto, normalizarWhats: normalizarWhats,
    processar: processar, doPost: doPost, doGet: doGet, configurarPlanilha: configurarPlanilha,
    CONFIG_PADRAO: CONFIG_PADRAO, CAB_AG: CAB_AG
  };
}
