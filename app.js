/* =====================================================================
   CONTEÚDO EDITÁVEL
   Para atualizar o site, edite só este bloco.
   ===================================================================== */

const SAAS_URL = "https://gestor-financeiro-two-flame.vercel.app/";

/* Planos (valores da plataforma). */
const PLANOS = [
  { id: "mensal",    nome: "Mensal",    valor: "26,99",  periodo: "por mês, cobrado todo mês", extras: ["Cancele quando quiser"] },
  { id: "semestral", nome: "Semestral", valor: "134,95", periodo: "pagamento único a cada 6 meses", extras: ["Equivale a R$ 22,49/mês"], economia: "Economize R$ 26,99" },
  { id: "anual",     nome: "Anual",     valor: "242,91", periodo: "pagamento único a cada 12 meses", extras: ["Equivale a R$ 20,24/mês"], economia: "Economize R$ 80,97" },
];

/* Formação: preencha instituicao, ano e imagem quando quiser. Campos vazios não aparecem. */
const CERTIFICADOS = [
  { curso: "Marketing Digital", instituicao: "Instituto SIESP", ano: "2026", horas: "144 horas",
    conteudo: "Marketing digital, Facebook Business, PowerPoint 2016, design gráfico, Photoshop CS6 e Canva.",
    imagem: "img/cert-marketing-digital.webp", miniatura: "img/cert-marketing-digital-thumb.webp" },
  { curso: "Informática", instituicao: "Instituto SIESP", ano: "2026", horas: "144 horas",
    conteudo: "Introdução à informática, Windows 11, Word 2016, Excel 2019, PowerPoint 2016 e internet.",
    imagem: "img/cert-informatica.webp", miniatura: "img/cert-informatica-thumb.webp" },
  { curso: "Gestão Empresarial", instituicao: "Instituto SIESP", ano: "2026", horas: "144 horas",
    conteudo: "Liderança eficaz, empreendedorismo, departamento pessoal, funções administrativas, recursos humanos, matemática financeira e assistente contábil.",
    imagem: "img/cert-gestao-empresarial.webp", miniatura: "img/cert-gestao-empresarial-thumb.webp" },
];

/* Contatos: preencha o link. Canais com link vazio não aparecem.
   WhatsApp: "https://wa.me/55DDDNUMERO"   E-mail: "mailto:voce@email.com" */
/* Instagram: só para publicações e portfólio. NÃO é canal de contato
   (o contato é pelo WhatsApp), por isso não entra em CONTATOS. */
const INSTAGRAM_URL = "https://www.instagram.com/gabrielmaia.solucoes/";
/* Simulador de site (projeto separado, repositório seusite-gma): destino de todos os botões "Quero…",
   do "Quero um projeto" do portfólio e do link "Conte sobre o seu projeto" no rodapé. */
const SIMULADOR_URL = "https://seusite-gma.vercel.app/";
/* Simulador de cardápio (projeto separado, repositório seucardapio-gma). Os links do bloco
   "Dois jeitos de começar" (Serviços) são montados com estes dois endereços:
   eu monto → site, cardápio ou ?combo=cardapio; Gabriel faz → ?caminho=gabriel ou ?combo=gabriel. */
const CARDAPIO_URL = "https://seucardapio-gma.vercel.app/";
/* Página "O que você quer criar?" (projeto/index.html): o cliente marca Site e/ou Cardápio com o (+)
   e segue para o simulador certo (os dois = mesmo destino de "Site + cardápio"). Destino de
   "Quero um projeto", "Quero um site", "Quero uma landing page", "Quero um cardápio" e do rodapé. */
const PROJETO_URL = "projeto/";
const TIKTOK_URL = "https://www.tiktok.com/@gabrielmaia.solucoes";

const CONTATOS = [
  { canal: "TikTok",    rotulo: "", link: "" },
  { canal: "WhatsApp",  rotulo: "(11) 99382-8372", link: "https://wa.me/5511993828372" },
];

const CATEGORIAS = [
  { id: "sites",    nome: "Sites e landing pages" },
  { id: "sistemas", nome: "Sistemas e SaaS" },
  { id: "design",   nome: "Design e projetos digitais" },
];


/* Projetos (os primeiros da lista aparecem primeiro). Para adicionar, copie este modelo:
  {
    nome: "", categoria: "sites",  // sites (Portfólio de sites) | design (Estratégias e apresentações) | sistemas (Sistemas)
    tipo: "terceiros",             // proprio | terceiros
    descricao: "", objetivo: "", problema: "", solucao: "",
    imagens: ["img/projeto.webp"], ferramentas: ["Claude", "Lovable"], link: "https://..."
  },
*/
const PROJETOS = [
  {
    nome: "Gestor para Negócios & Pessoal",
    categoria: "sistemas",
    tipo: "proprio",
    descricao: "Plataforma de gestão financeira para pequenos negócios, autônomos e uso pessoal.",
    objetivo: "Oferecer controle e acompanhamento financeiro em uma plataforma simples, prática e acessível.",
    problema: "Pequenos empreendedores controlam as finanças em cadernos, planilhas ou de memória e não conseguem enxergar quanto realmente ganham.",
    solucao: "Um ambiente único com entradas e saídas, despesas, faturamento e lucro, previsão de caixa, contas fixas e um consultor financeiro com IA.",
    imagens: ["img/painel.webp", "img/previsao.webp", "img/consultor.webp"],
    ferramentas: [],
    link: SAAS_URL,
    destaque: "#saas"
  },
  {
    nome: "Simulador de site",
    categoria: "sistemas",
    tipo: "proprio",
    descricao: "Veja como ficaria o seu site antes mesmo de eu fazer e me envie o seu projeto pelo WhatsApp.",
    objetivo: "Mostrar ao cliente como o site dele pode ficar antes mesmo da primeira conversa, sem cadastro e sem compromisso.",
    problema: "",
    solucao: "Formulário em 7 etapas (segmento, modelo, identidade, textos, serviços, contato e finalização) com a prévia do site mudando em tempo real, edição direta dos textos, visualização no celular e no computador e envio pelo WhatsApp com um link que abre a prévia exatamente como foi montada.",
    imagens: ["img/proj-simulador-1.webp", "img/proj-simulador-2.webp"],
    ferramentas: [],
    link: SIMULADOR_URL
  },
  {
    nome: "Simulador de cardápio",
    categoria: "sistemas",
    tipo: "proprio",
    descricao: "Monte o cardápio digital do seu negócio, teste o pedido como se fosse um cliente e me envie pelo WhatsApp.",
    objetivo: "Mostrar ao dono do negócio como o cardápio dele pode ficar e funcionar antes da primeira conversa, sem cadastro e sem compromisso.",
    problema: "",
    solucao: "Formulário em 8 etapas (ramo, modelo, identidade, informações, pedidos, produtos, recursos e finalização) que já começa com produtos de exemplo do ramo. A prévia funciona de verdade: carrinho, opções como sabores e tamanhos, entrega ou retirada e aviso de aberto ou fechado. Também pode virar uma seção do site, no combo com o Simulador de site, e no final tudo vai pelo WhatsApp com um link que abre o projeto.",
    imagens: ["img/proj-cardapio-1.webp", "img/proj-cardapio-2.webp"],
    ferramentas: [],
    link: CARDAPIO_URL
  },
  {
    nome: "Estratégias e e-books sob medida pra você",
    categoria: "design",
    tipo: "terceiros",
    descricao: "Planejamento estratégico de redes sociais para um salão de beleza. Contatos, endereço e nomes pessoais estão borrados para preservar o cliente.",
    objetivo: "Organizar a apresentação do perfil e facilitar a continuidade com pouco tempo e sem rotina pesada.",
    problema: "",
    solucao: "Guia de 23 páginas com diagnóstico, identidade visual, orientações de fotografia, estratégia de conteúdo, calendário editorial e manual de continuidade.",
    imagens: ["img/proj-estrategia-1.webp", "img/proj-estrategia-2.webp"],
    ferramentas: [],
    link: ""
  },
  {
    nome: "Ely Fashion Hair",
    categoria: "sites",
    tipo: "terceiros",
    descricao: "Landing page do Ely Fashion Hair, salão de beleza em Carapicuíba (SP).",
    objetivo: "Incentivar as clientes a avaliar o salão no Google e facilitar o agendamento pelo WhatsApp.",
    problema: "",
    solucao: "Página com selo de aberto ou fechado em tempo real, galeria de trabalhos com filtro e ampliação, abas de serviços, horários e botões diretos para avaliação no Google e WhatsApp.",
    imagens: ["img/proj-ely-1.webp", "img/proj-ely-2.webp"],
    ferramentas: [],
    link: "https://ely-fashion-hair-site.vercel.app/"
  },
  {
    nome: "Adequar Ambientes Planejados",
    categoria: "sites",
    tipo: "terceiros",
    descricao: "Site institucional da Adequar, de móveis planejados sob medida em Carapicuíba (SP).",
    objetivo: "Apresentar os ambientes e trabalhos da empresa e levar o visitante a pedir um orçamento.",
    problema: "",
    solucao: "Seções de ambientes, galeria, depoimentos e redes sociais, com formulário de orçamento que abre o WhatsApp com a mensagem pronta.",
    imagens: ["img/proj-adequar-1.webp", "img/proj-adequar-2.webp"],
    ferramentas: [],
    link: "https://adequar-planejados.vercel.app/"
  },
  {
    nome: "Big Lar Marcenaria & Marmoraria",
    categoria: "sites",
    tipo: "terceiros",
    descricao: "Site one-page da Big Lar, marcenaria e marmoraria em Carapicuíba (SP).",
    objetivo: "Mostrar os projetos de marcenaria e marmoraria e facilitar o pedido de orçamento.",
    problema: "",
    solucao: "Galeria de projetos com ampliação, ambientes, avaliações de clientes, indicador de aberto ou fechado e formulário que envia o pedido pelo WhatsApp.",
    imagens: ["img/proj-biglar-1.webp", "img/proj-biglar-2.webp"],
    ferramentas: [],
    link: "https://big-lar-site.vercel.app/"
  },
  {
    nome: "Studio Val Fashion",
    categoria: "sites",
    tipo: "terceiros",
    descricao: "Landing page do Studio Val Fashion, cabeleireira em Carapicuíba (SP), com espaço para a Débora Nails.",
    objetivo: "Apresentar os resultados do salão e facilitar o agendamento com hora marcada.",
    problema: "",
    solucao: "Galeria de resultados, serviços, área de unhas, avaliações, horários com indicador de aberto agora e contato direto pelo WhatsApp.",
    imagens: ["img/proj-valfashion-1.webp", "img/proj-valfashion-2.webp"],
    ferramentas: [],
    link: "https://studio-val-fashion.vercel.app/"
  },
  {
    nome: "Apresentação: Gestão Integrada de Facilities",
    categoria: "design",
    tipo: "terceiros",
    descricao: "Apresentação de propostas de organização, conservação e otimização de recursos para uma empresa. Nomes, logotipos e textos internos estão borrados para preservar o cliente.",
    objetivo: "Organizar observações de campo e sugestões de melhoria em um material claro e profissional, apresentado à coordenação e ao RH.",
    problema: "",
    solucao: "17 páginas com capa, nota executiva e uma página por proposta, com títulos fortes, cartões, ícones, fotos ilustrativas e o mesmo padrão visual do início ao fim.",
    imagens: ["img/proj-facilities-a-1.webp", "img/proj-facilities-a-2.webp", "img/proj-facilities-a-3.webp", "img/proj-facilities-a-4.webp", "img/proj-facilities-a-5.webp"],
    ferramentas: [],
    link: ""
  },
  {
    nome: "Apresentação: Projetos e Propostas de Melhoria Contínua",
    categoria: "design",
    tipo: "terceiros",
    descricao: "Apresentação de propostas de melhoria em limpeza, conservação, segurança e infraestrutura para uma empresa. Nomes, logotipos e textos internos estão borrados para preservar o cliente.",
    objetivo: "Apresentar à coordenação e ao RH um plano de melhorias com diagnóstico e proposta para cada ponto observado.",
    problema: "",
    solucao: "14 páginas com capa, nota executiva e páginas por tema, combinando cartões de diagnóstico e proposta com imagens que ilustram cada sugestão.",
    imagens: ["img/proj-facilities-b-1.webp", "img/proj-facilities-b-2.webp", "img/proj-facilities-b-3.webp", "img/proj-facilities-b-4.webp", "img/proj-facilities-b-5.webp"],
    ferramentas: [],
    link: ""
  },
];

/* ===================================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg>';

if ($("#year")) $("#year").textContent = new Date().getFullYear();
$$(".saas-link").forEach(a => a.href = SAAS_URL);
$$(".ig-link").forEach(a => a.href = INSTAGRAM_URL);
$$(".tt-link").forEach(a => a.href = TIKTOK_URL);

if ($("#ideas")) {
/* ---------- Laboratório de ideias (hero) ---------- */
const IDEIAS = [
  { rotulo: "Site para minha barbearia", final: "um site no ar, pronto para receber clientes",
    passos: ["Quem é o cliente, quais serviços e preços mostrar, como ele vai entrar em contato.",
             "Descrevo para a IA as seções, o estilo e o que o site precisa fazer.",
             "Confiro textos, layout e se cada parte faz sentido para quem vai visitar.",
             "Abro no celular, clico em tudo, testo os botões de contato.",
             "Corrijo o que ficou confuso ou travou e refino os detalhes."] },
  { rotulo: "Landing page de lançamento", final: "uma página focada em apresentar o lançamento",
    passos: ["O que está sendo lançado, para quem e qual ação a pessoa deve tomar.",
             "Organizo a mensagem e oriento a IA na estrutura da página.",
             "Reviso a clareza da mensagem e a ordem das informações.",
             "Testo em telas diferentes e confiro se o botão principal funciona.",
             "Ajusto textos e layout até a página ficar direta e clara."] },
  { rotulo: "Sistema para organizar meu negócio", final: "um sistema simples que resolve um problema real",
    passos: ["Qual problema do dia a dia o sistema precisa resolver e quem vai usar.",
             "Divido em partes e conduzo a IA na construção de cada uma.",
             "Analiso se cada função faz o que deveria fazer.",
             "Uso o sistema como o usuário usaria, com situações reais.",
             "Melhoro o que ficou difícil de usar, versão após versão."] },
  { rotulo: "Apresentação para a diretoria", final: "uma apresentação clara e profissional, pronta para a reunião",
    passos: ["O que precisa ser aprovado, quem vai assistir e quais informações você já tem.",
             "Organizo diagnóstico, soluções e benefícios e uso a IA para estruturar o material.",
             "Reviso textos, números e a ordem dos argumentos.",
             "Leio como quem vai receber: está claro, objetivo e convincente?",
             "Ajusto o design e os detalhes até ficar com cara de empresa."] },
  { rotulo: "Organizar as redes sociais do meu negócio", final: "um planejamento simples para manter os perfis profissionais",
    passos: ["Analiso os perfis (bio, destaques, feed) e o que o seu negócio oferece.",
             "Defino identidade visual, tom de comunicação e tipos de conteúdo, com apoio da IA.",
             "Confiro se o perfil mostra com clareza os serviços e o caminho até o contato.",
             "Penso na sua rotina: o plano precisa caber no seu tempo.",
             "Entrego o guia com calendário, orientações e manual de continuidade."] },
];
const ETAPAS = ["Entender", "Orientar a IA", "Analisar", "Testar", "Aprimorar", "Solução"];
let ideiaAtual = null, passoAtual = 0, labTimer = null, ideiaTexto = "";

function generica(txt){
  return { rotulo: txt, final: "uma solução digital para “" + txt + "”",
    passos: ["Entendo o que “" + txt + "” precisa resolver e para quem.",
             "Organizo a ideia e oriento a IA na construção.",
             "Analiso o resultado, parte por parte.",
             "Testo como quem vai usar de verdade.",
             "Ajusto e refino até funcionar bem."] };
}
function renderIdeias(){
  $("#ideas").innerHTML = IDEIAS.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="${ideiaAtual === IDEIAS[i]}">${esc(d.rotulo)}</button>`).join("");
}
function renderTrack(){
  const d = ideiaAtual;
  $("#track").innerHTML = ETAPAS.map((e, i) => {
    const txt = d ? (i < 5 ? d.passos[i] : "Resultado: " + d.final + ".") : "";
    return `<button type="button" class="step ${i === 5 ? "final" : ""}" data-s="${i}"><span class="dot">${i === 5 ? "✓" : i + 1}</span><span><b>${e}</b><p>${esc(txt)}</p></span></button>`;
  }).join("");
  setPasso(passoAtual);
}
function setPasso(n){
  passoAtual = n;
  $$(".step").forEach((s, i) => { s.classList.toggle("active", i === n); s.classList.toggle("done", i < n); });
}
function play(){
  clearInterval(labTimer);
  setPasso(0);
  if (reduce) { setPasso(5); return; }
  labTimer = setInterval(() => { if (passoAtual >= 5) return clearInterval(labTimer); setPasso(passoAtual + 1); }, 1700);
}
function escolher(d){
  ideiaAtual = d; ideiaTexto = d.rotulo;
  renderIdeias(); renderTrack(); play();
  $("#labOut").textContent = "Gostou do caminho? Me conte mais sobre a sua ideia.";
  $("#fromLab").innerHTML = "Sua ideia: <b>" + esc(ideiaTexto) + "</b>";
}
$("#ideas").addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b) escolher(IDEIAS[+b.dataset.i]); });
$("#track").addEventListener("click", e => { const b = e.target.closest(".step"); if (b) { clearInterval(labTimer); setPasso(+b.dataset.s); } });
$("#ownIdea").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#ideaInput").value.trim();
  if (!v) { $("#ideaInput").focus(); return; }
  escolher(generica(v));
});
ideiaAtual = IDEIAS[0]; renderIdeias(); renderTrack();
setTimeout(play, reduce ? 0 : 900);
}

if ($("#kTabs")) {
/* ---------- Conhecimentos (abas) ---------- */
const kTabs = $$(".k-tab");
function selK(tab, focus){
  kTabs.forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    const p = document.getElementById(t.getAttribute("aria-controls")); p.hidden = !on; if (on) { p.classList.remove("anim"); void p.offsetWidth; p.classList.add("anim"); } });
  if (focus) tab.focus();
}
kTabs.forEach((t, i) => {
  t.addEventListener("click", () => selK(t));
  t.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); selK(kTabs[(i + 1) % kTabs.length], true); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); selK(kTabs[(i - 1 + kTabs.length) % kTabs.length], true); }
  });
});

/* Certificados */
const SEAL = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 10.5l3 3 7-7"/></svg>';
const ZOOM = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14M7 5v4M5 7h4"/></svg>';
$("#certList").innerHTML = CERTIFICADOS.map((c, i) => {
  const meta = [c.instituicao, c.ano, c.horas].filter(Boolean).join(", ");
  const img = c.miniatura || c.imagem;
  return `<button type="button" class="cert reveal" data-c="${i}" ${c.imagem ? "" : "disabled"} aria-label="Ver certificado de ${esc(c.curso)}">
    ${img ? `<span class="cert-img"><img src="${esc(img)}" alt="" loading="lazy"><span class="cert-zoom">${ZOOM}Ver certificado</span></span>` : ""}
    <span class="cert-info"><span class="seal">${SEAL}</span><span><b>${esc(c.curso)}</b>${meta ? `<span class="cert-meta">${esc(meta)}</span>` : ""}${c.conteudo ? `<span class="cert-topics">${esc(c.conteudo)}</span>` : ""}</span></span>
  </button>`;
}).join("");
const certDlg = $("#certDialog"); let certFocus = null;
$("#certList").addEventListener("click", e => {
  const b = e.target.closest(".cert[data-c]"); if (!b) return;
  const c = CERTIFICADOS[+b.dataset.c]; if (!c.imagem) return;
  certFocus = b;
  $("#certTitle").textContent = c.curso;
  $("#certInst").textContent = [c.instituicao, c.ano].filter(Boolean).join(", ");
  $("#certImg").src = c.imagem;
  $("#certImg").alt = "Certificado do curso de " + c.curso + " emitido para Gabriel Maia Araújo";
  $("#certTxt").textContent = [c.conteudo, c.horas ? "Carga horária: " + c.horas + ". Curso profissionalizante." : ""].filter(Boolean).join(" ");
  certDlg.showModal();
});
$("#certClose").addEventListener("click", () => certDlg.close());
certDlg.addEventListener("click", e => { if (e.target === certDlg) certDlg.close(); });
certDlg.addEventListener("close", () => certFocus && certFocus.focus());
}

if ($("#projetos .cf")) {
/* ---------- Portfólio: dois carrosséis 3D (coverflow) ---------- */
/* Cada bloco mostra os projetos da sua categoria (campo "categoria" em PROJETOS).
   Para incluir um projeto num bloco, basta adicioná-lo em PROJETOS com a categoria certa.
   Com 1 projeto aparece um cartão fixo; com 2 ou mais, o carrossel 3D liga sozinho. */
const GRUPOS = {
  sites:       p => p.categoria === "sites",
  estrategias: p => p.categoria === "design",
  sistemas:    p => p.categoria === "sistemas",
};
const nomeCat = id => (CATEGORIAS.find(c => c.id === id) || {}).nome || "";
const nomeTipo = t => t === "proprio" ? "Projeto próprio" : "Trabalho para terceiros";
const badges = p => `<span class="badge">${esc(nomeCat(p.categoria))}</span><span class="badge ${p.tipo === "proprio" ? "own" : ""}">${nomeTipo(p.tipo)}</span>`;

function cartao(p){
  const idx = PROJETOS.indexOf(p), capa = p.imagens && p.imagens[0];
  return `<article class="cf-card">
    <div class="cf-img">${capa ? `<img src="${esc(capa)}" alt="Tela do projeto ${esc(p.nome)}" loading="lazy" draggable="false">` : ""}</div>
    <div class="cf-body">
      <div class="badges">${badges(p)}</div>
      <h4>${esc(p.nome)}</h4>
      ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ""}
      <div class="proj-actions">
        <button class="btn btn-accent" type="button" data-open="${idx}">Ver detalhes</button>
        ${p.destaque ? `<a class="btn btn-line" href="${esc(p.destaque)}">Ver apresentação</a>` : (p.link ? `<a class="btn btn-line" href="${esc(p.link)}" target="_blank" rel="noopener">Acessar ${ARROW}</a>` : "")}
      </div>
    </div>
  </article>`;
}

function carrossel(root){
  const lista = PROJETOS.filter(GRUPOS[root.dataset.cf] || (() => false));
  const bloco = root.closest(".cf-block");
  if (!lista.length) { bloco.hidden = true; return; }
  const track = $(".cf-track", root), stage = $(".cf-stage", root), dots = $(".cf-dots", bloco);
  track.innerHTML = lista.map(cartao).join("");
  const cards = $$(".cf-card", track), n = cards.length;
  dots.innerHTML = lista.map((p, i) => `<button type="button" aria-label="${esc(p.nome)}"></button>`).join("");
  if (n < 2) { root.classList.add("cf-single"); $(".cf-stage", root).removeAttribute("tabindex"); }
  let atual = 0, antes = null;
  const rel = i => { let d = ((i - atual) % n + n) % n; if (d > n / 2) d -= n; if (n === 2 && d === -1) d = 1; return d; };

  function layout(){
    const w = cards[0].offsetWidth, mobile = innerWidth < 700;
    const passo = w * (mobile ? .5 : .58), passo2 = w * (mobile ? .3 : .42);
    cards.forEach((c, i) => {
      const d = rel(i), ad = Math.abs(d), sg = Math.sign(d);
      const x = ad === 0 ? 0 : sg * (passo + (ad - 1) * passo2);
      const z = -ad * (mobile ? 160 : 220), rot = -sg * Math.min(ad, 2) * (mobile ? 30 : 38);
      const sc = ad === 0 ? 1 : (mobile ? .78 : .84) - (ad - 1) * .08;
      if (antes && Math.abs(antes[i] - d) > 2) { c.style.transition = "none"; requestAnimationFrame(() => requestAnimationFrame(() => c.style.transition = "")); }
      c.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${rot}deg) scale(${sc})`;
      c.style.zIndex = 10 - ad;
      c.style.opacity = ad > 2 ? 0 : 1;
      c.style.setProperty("--shade", ad === 0 ? 0 : Math.min(.35 + (ad - 1) * .25, .7));
      c.classList.toggle("is-active", ad === 0);
      c.setAttribute("aria-hidden", ad !== 0);
      $$("a,button", c).forEach(el => el.tabIndex = ad === 0 ? 0 : -1);
    });
    antes = cards.map((c, i) => rel(i));
    $$("button", dots).forEach((b, i) => b.setAttribute("aria-current", i === atual));
  }
  const ir = i => { atual = (i % n + n) % n; layout(); };
  $(".cf-prev", root).addEventListener("click", () => ir(atual - 1));
  $(".cf-next", root).addEventListener("click", () => ir(atual + 1));
  dots.addEventListener("click", e => { const b = e.target.closest("button"); if (b) ir($$("button", dots).indexOf(b)); });
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
  });
  // Arrastar (dedo ou mouse)
  let x0 = null, y0 = 0, arrastou = false, id = null;
  stage.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    x0 = e.clientX; y0 = e.clientY; arrastou = false; id = e.pointerId;
  });
  stage.addEventListener("pointermove", e => {
    if (x0 === null || e.pointerId !== id) return;
    const dx = e.clientX - x0;
    if (!arrastou && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - y0)) { arrastou = true; stage.setPointerCapture(id); stage.classList.add("dragging"); }
  });
  const soltar = e => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null; stage.classList.remove("dragging");
    if (arrastou && Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
  };
  stage.addEventListener("pointerup", soltar);
  stage.addEventListener("pointercancel", () => { x0 = null; stage.classList.remove("dragging"); });
  // Depois de arrastar, não abre nada; clicar num cartão lateral traz ele para a frente
  stage.addEventListener("click", e => {
    if (arrastou) { e.preventDefault(); e.stopPropagation(); arrastou = false; return; }
    const c = e.target.closest(".cf-card");
    if (c && !c.classList.contains("is-active")) { e.preventDefault(); e.stopPropagation(); ir(cards.indexOf(c)); }
  }, true);
  addEventListener("resize", layout);
  layout();
}
$$("#projetos .cf").forEach(carrossel);
$("#projSlot").innerHTML = `<div class="slot"><div><b>Próximo projeto pode ser o&nbsp;seu</b><p>Tem um negócio que precisa aparecer melhor na internet ou uma ideia que ainda está no papel? Me conte o que você imagina e eu cuido de tudo: do primeiro rascunho ao site, landing page ou sistema funcionando no ar.</p></div><a class="btn btn-line" href="${PROJETO_URL}">Quero um projeto</a></div>`;

const dlg = $("#projDialog"); let lastFocus = null;
$("#projetos").addEventListener("click", e => {
  const b = e.target.closest("[data-open]"); if (!b) return;
  const p = PROJETOS[+b.dataset.open]; lastFocus = b;
  $("#dlgMeta").innerHTML = badges(p);
  $("#dlgTitle").textContent = p.nome;
  const linhas = [["Descrição", p.descricao], ["Objetivo", p.objetivo], ["Problema", p.problema], ["Solução", p.solucao], ["Ferramentas", (p.ferramentas || []).join(", ")]].filter(([, v]) => v);
  $("#dlgBody").innerHTML =
    (p.imagens && p.imagens.length ? `<div class="dlg-gallery">${p.imagens.map(s => `<img src="${esc(s)}" alt="Tela do projeto ${esc(p.nome)}">`).join("")}</div>` : "") +
    `<dl>${linhas.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` +
    (p.link ? `<a class="btn btn-accent" href="${esc(p.link)}" target="_blank" rel="noopener">Acessar projeto ${ARROW}</a>` : "");
  dlg.showModal();
});
$("#dlgClose").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => lastFocus && lastFocus.focus());
}

if ($("#viewer")) {
/* ---------- Visualizador de telas ---------- */
const TELAS = [
  { nome: "Início", desc: "Saldo, entradas, saídas e contas em uma tela.", img: "img/painel.webp", alt: "Tela inicial com saldo total, entradas e saídas do mês, dívidas pendentes e recebimentos futuros" },
  { nome: "Previsão de caixa", desc: "O saldo previsto dia a dia, com alerta de aperto.", img: "img/previsao.webp", alt: "Tela de previsão de caixa com saldo previsto e alerta de saldo negativo" },
  { nome: "Consultor financeiro", desc: "Nota de saúde financeira e plano da semana.", img: "img/consultor.webp", alt: "Tela do consultor financeiro com nota de saúde financeira e plano da semana" },
];
let tela = 0, telaTimer = null;
$("#vTabs").innerHTML = TELAS.map((t, i) => `<button class="v-tab" role="tab" aria-selected="${i === 0}" data-t="${i}"><b>${esc(t.nome)}</b><span>${esc(t.desc)}</span><i class="bar"></i></button>`).join("");
$("#stage").innerHTML = TELAS.map((t, i) => `<img src="${t.img}" alt="${esc(t.alt)}" class="${i === 0 ? "on" : ""}" ${i ? "" : ""}>`).join("");
function setTela(i){
  tela = i;
  $$(".v-tab").forEach((b, j) => { b.setAttribute("aria-selected", j === i); const bar = b.querySelector(".bar"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; });
  $$("#stage img").forEach((im, j) => im.classList.toggle("on", j === i));
  $("#screenName").textContent = TELAS[i].nome;
}
function autoTela(){ clearInterval(telaTimer); if (!reduce) telaTimer = setInterval(() => setTela((tela + 1) % TELAS.length), 6000); }
$("#vTabs").addEventListener("click", e => { const b = e.target.closest(".v-tab"); if (b) { setTela(+b.dataset.t); autoTela(); } });
const viewer = $("#viewer");
viewer.addEventListener("mouseenter", () => { clearInterval(telaTimer); viewer.classList.add("paused"); });
viewer.addEventListener("mouseleave", () => { viewer.classList.remove("paused"); autoTela(); });
new IntersectionObserver(([en]) => { en.isIntersecting ? autoTela() : clearInterval(telaTimer); }, { threshold: .3 }).observe(viewer);

/* ---------- Simulador ---------- */
const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
function sim(){
  const v = +$("#vendas").value, g = +$("#gastos").value, l = v - g, max = Math.max(v, g);
  $("#vendasOut").textContent = brl(v); $("#gastosOut").textContent = brl(g);
  $("#barIn").style.width = (v / max * 100) + "%"; $("#barOut").style.width = (g / max * 100) + "%";
  $("#lucro").textContent = brl(l);
  const r = $("#result"); r.classList.toggle("neg", l < 0); r.classList.toggle("pos", l >= 0);
  const pct = Math.round(l / v * 100);
  $("#resultMsg").textContent = l < 0
    ? "As despesas passaram das vendas. É esse tipo de situação que a plataforma ajuda a perceber a tempo."
    : `Das vendas, sobraram ${pct}%. Saber esse número todo mês é o começo da organização.`;
}
$("#vendas").addEventListener("input", sim); $("#gastos").addEventListener("input", sim); sim();

/* ---------- Benefícios ---------- */
const CHECK = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 10.5l3 3 7-7"/></svg>';
$("#benefits").innerHTML = ["Mais organização financeira", "Entradas e saídas fáceis de visualizar", "Despesas acompanhadas de perto", "Mais clareza sobre faturamento e lucro", "Apoio no planejamento", "Menos anotações manuais", "Tudo em um único ambiente"]
  .map(b => `<li class="reveal">${CHECK}${b}</li>`).join("");

/* ---------- Planos ---------- */
$("#seg").insertAdjacentHTML("beforeend", PLANOS.map((p, i) => `<button type="button" data-p="${i}" aria-pressed="${i === 2}">${p.nome}</button>`).join(""));
function setPlano(i){
  const p = PLANOS[i];
  $$("#seg button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  $("#seg .pill").style.transform = `translateX(${i * 100}%)`;
  $("#priceVal").textContent = p.valor;
  $("#pricePer").textContent = p.periodo;
  $("#priceExtra").innerHTML = (p.economia ? `<span class="save">${p.economia}</span>` : "") + p.extras.map(x => `<span>${x}</span>`).join("");
  const pv = $("#priceVal"); pv.animate && !reduce && pv.animate([{ transform: "translateY(8px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" });
}
$("#seg").addEventListener("click", e => { const b = e.target.closest("button[data-p]"); if (b) setPlano(+b.dataset.p); });
setPlano(2);
}

/* ---------- Contatos ---------- */
const ativos = CONTATOS.filter(c => c.link);
$("#channels").innerHTML = ativos.length
  ? ativos.map(c => `<a href="${esc(c.link)}" target="_blank" rel="noopener"><b>${esc(c.canal)}</b><span>${esc(c.rotulo || c.link.replace(/^(mailto:|https?:\/\/(www\.)?)/, ""))}</span></a>`).join("")
  : `<div class="ch-empty">Os canais de contato serão publicados em breve.</div>`;

/* WhatsApp: abre a conversa com uma mensagem pronta, incluindo o serviço ou a ideia escolhida no site */
$("#channels").addEventListener("click", e => {
  const a = e.target.closest("a[href*='wa.me']"); if (!a) return;
  const escolha = $("#fromLab b"), base = a.href.split("?")[0];
  const msg = "Olá, Gabriel! Vim pelo seu site" + (escolha ? " e tenho interesse em: " + escolha.textContent + "." : ".");
  a.href = base + "?text=" + encodeURIComponent(msg);
});

/* ---------- Navegação, progresso, revelações ---------- */
const menuBtn = $("#menuBtn"), links = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open); menuBtn.textContent = open ? "Fechar" : "Menu";
});
links.addEventListener("click", e => { if (e.target.tagName === "A" && links.classList.contains("open")) menuBtn.click(); });
/* ---------- Serviços: abrir/fechar (os botões "Quero…" levam ao Simulador de site (SIMULADOR_URL)) ---------- */
$$(".svc-btn").forEach(b => b.addEventListener("click", () => {
  const item = b.closest(".svc"), abrir = !item.classList.contains("open");
  item.classList.toggle("open", abrir);
  b.setAttribute("aria-expanded", abrir);
}));
/* Links dos simuladores ("Dois jeitos de começar" e "Quero um cardápio") */
const LINKS_SIM = {
  monto:   { site: SIMULADOR_URL, cardapio: CARDAPIO_URL, combo: SIMULADOR_URL + "?combo=cardapio" },
  gabriel: { site: SIMULADOR_URL + "?caminho=gabriel", cardapio: CARDAPIO_URL + "?caminho=gabriel", combo: CARDAPIO_URL + "?combo=gabriel" },
};
$$("[data-sim]").forEach(a => { const l = (LINKS_SIM[a.dataset.caminho] || {})[a.dataset.sim]; if (l) a.href = l; });
$$("[data-ideia]").forEach(a => a.addEventListener("click", () => {
  $("#fromLab").innerHTML = "Serviço: <b>" + esc(a.dataset.ideia) + "</b>";
}));

const prog = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
}, { passive: true });

const navMap = new Map($$("#navLinks a").filter(a => a.getAttribute("href").startsWith("#")).map(a => [a.getAttribute("href").slice(1), a]));
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { navMap.forEach(a => a.classList.remove("is-current")); const a = navMap.get(en.target.id); if (a) a.classList.add("is-current"); }
}), { rootMargin: "-45% 0px -50% 0px" });
navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); } }), { threshold: .15 });
$$(".reveal").forEach(el => rv.observe(el));
