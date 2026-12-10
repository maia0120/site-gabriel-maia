# Site pessoal — Gabriel Maia Araújo

Site estático sem framework e sem etapa de build: `index.html` (página principal), `gestor.html` (página completa do SaaS), `style.css` e `app.js` (compartilhados pelas duas páginas) + pasta `img/`.
Uso: apresentação pessoal, portfólio e link da bio (Instagram/TikTok). Hospedagem planejada: GitHub + Vercel (preset "Other", sem build).

## Logo
A logo do cabeçalho é o arquivo vetorial `img/gma-logo.svg` (GMA + "SOLUÇÕES DIGITAIS" na mesma largura, cor #1A1405), igual à das redes sociais, dentro do quadro amarelo `.mark i`. Não voltar a montar a logo com texto em CSS: no celular (Android) o navegador aumenta fontes muito pequenas e o "SOLUÇÕES DIGITAIS" ficava espremido.

## Onde editar o conteúdo
Tudo o que muda com frequência fica no bloco **CONTEÚDO EDITÁVEL**, no início do `app.js`. Cada parte do script só roda se a seção dela existir na página (ex.: laboratório, certificados e portfólio só no `index.html`; telas, simulador e planos só no `gestor.html`).
- `PROJETOS`: portfólio (há um modelo comentado). Campos vazios não aparecem na página.
  Já inclui, além do Gestor, quatro sites para clientes liberados pelo Gabriel: Ely Fashion Hair, Adequar Ambientes Planejados, Big Lar e Studio Val Fashion (capturas em `img/proj-*.webp`). Ferramentas e "problema" ficaram vazios porque não foram informados. Cada um desses sites tem no rodapé um bloco "Site desenvolvido por:" com o botão amarelo pulsante "GMA Soluções Digitais", que leva a https://site-gabriel-maia.vercel.app/.
- `CERTIFICADOS`: os três cursos do Instituto SIESP (2026, 144 h cada), com imagem e miniatura em `img/`.
- `CONTATOS`: WhatsApp preenchido ((11) 99382-8372); TikTok ainda vazio (não aparece). **Sem e-mail**, por decisão do Gabriel. O link do WhatsApp abre com mensagem pronta citando o serviço ou a ideia escolhida no site.
- `INSTAGRAM_URL`: @gabrielmaia.solucoes. **Não é canal de contato** (o contato é só pelo WhatsApp): aparece como "Acompanhe no Instagram" no fim de Projetos, num bloco próprio logo abaixo do cartão amarelo de Contato (separado dele, com o texto deixando claro que orçamentos são pelo WhatsApp) e no rodapé das duas páginas. Nunca dentro do cartão de Contato nem na lista de canais.
- `TIKTOK_URL`: @gabrielmaia.solucoes. Mesma regra do Instagram (não é canal de contato): botão "TikTok" ao lado do "Instagram" nos blocos "Acompanhe… no Instagram e no TikTok" (classe `.tt-link`) e no rodapé das duas páginas. O TikTok de `CONTATOS` continua vazio.
- `PLANOS` e `SAAS_URL`: dados do SaaS.

## Página de briefing (`briefing/index.html`, endereço /briefing)
Formulário curto ("Conte sobre o seu projeto") para o link da mensagem de ausência do WhatsApp Business. O cliente escolhe o serviço (site, apresentação, Instagram ou outra ideia), as perguntas mudam conforme a escolha, e o botão final abre o WhatsApp (5511993828372) com as respostas formatadas. Não tem servidor: nada é guardado fora do aparelho (só um rascunho no localStorage). Não pede preço nem fotos; fotos vão depois pela conversa. Os modelos citados são só os do portfólio. Link discreto no rodapé das páginas.

## Regras do briefing (respeitar sempre)
- Visual escuro, editorial, com personalidade. Nada de cara de site genérico de IA: sem gradientes roxos/azuis, brilhos, glassmorphism exagerado, elementos flutuantes ou grades repetitivas de cartões.
- Paleta: grafite `#121316`, off-white `#F4F1EA`, faixa clara `#F1EEE6`, destaque amarelo `#FFC83D` (usado com moderação).
- Tipografia: Bricolage Grotesque (títulos e interface) e Newsreader (citações).
- **Nunca inventar** projetos, clientes, depoimentos, instituições, datas, telas ou funcionalidades.
- Gabriel não é programador tradicional: ele desenvolve conduzindo ferramentas de IA (Claude, ChatGPT, Gemini, Lovable). Não exagerar experiência nem prometer resultados de marketing.
- Sem fotografia pessoal.

## SaaS em destaque
Na página inicial, a seção `#saas` é só um resumo (descrição curta, 7 dias grátis, preço a partir de, uma captura) com botão para `gestor.html`, para não tirar o foco de quem quer contratar um serviço. Toda a explicação (telas, simulador, público, funcionalidades, planos) fica em `gestor.html`.
Gestor para Negócios & Pessoal: https://gestor-financeiro-two-flame.vercel.app/
- Planos (conforme a plataforma): Mensal R$ 26,99; Semestral R$ 134,95 (R$ 22,49/mês); Anual R$ 242,91 (R$ 20,24/mês); 7 dias grátis.
- O briefing original dizia R$ 214,91 no anual; o site usa o valor da plataforma.
- As capturas em `img/painel.webp`, `img/previsao.webp` e `img/consultor.webp` são reais, com dados fictícios de demonstração.
- O consultor com IA é ferramenta de apoio: não apresentá-lo como contador ou consultor profissional.

## Serviços (seção `#servicos`, depois de "Sobre mim")
Dois grupos em lista editorial que abre ao clicar: **Construir no digital** (Sites, Landing pages, Sistemas com IA) e **Apresentar e planejar** (Apresentações e propostas, Planejamento de Instagram). Os botões "Quero…" (e o "Quero um projeto" do portfólio) levam ao briefing (`briefing/?servico=site|apr|ig|out`), que já abre com o serviço marcado.
- Os serviços de apresentações e Instagram vêm de trabalhos reais feitos para clientes, mas **sem autorização para exibir**: não citar nomes de clientes, empresas ou mostrar os materiais até o Gabriel liberar.
- Exceção liberada pelo Gabriel: as 2 apresentações de propostas em Facilities estão no portfólio (`img/proj-facilities-a-*.webp` e `img/proj-facilities-b-*.webp`, um cartão para cada) **com nomes, logotipos, fotos de pessoas reais e textos internos borrados**. Nunca usar as versões sem borrão nem citar o nome da empresa ou das pessoas.
- Exceção liberada pelo Gabriel (com permissão da dona): o planejamento de Instagram de um salão está no portfólio (`img/proj-estrategia-*.webp`), com contatos, endereço e nomes pessoais borrados.
- Sem promessas de seguidores, vendas ou faturamento.

## Recursos interativos já implementados
Laboratório de ideias no topo (etapas do processo, inclusive apresentação e Instagram), lista de serviços expansível, abas em Conhecimentos, certificados com visualização ampliada, filtros, detalhes e "Ver mais projetos" no portfólio (mostra `PROJETOS_POR_VEZ` por vez, hoje 3; a ordem da lista `PROJETOS` é a ordem de exibição), alternância das telas do SaaS, simulador "quanto sobrou?" (ilustrativo), seletor de planos, barra de progresso de leitura e destaque da seção atual no menu.

## Pendências
- O briefing original chegou cortado na seção de portfólio ("Enquanto não…"): confirmar com ele o comportamento final do portfólio e da seção de contato.
- Confirmar o nome oficial do curso listado como "Gestão Empresarial".
- Novos projetos do portfólio, conforme forem concluídos e autorizados.

## Agenda de reuniões (`agenda/`, endereço /agenda)
- Página pública `agenda/index.html`: o cliente escolhe dia e horário, informa nome, WhatsApp e assunto e recebe um **código de 6 caracteres** (sem I, O, 0 e 1). Com o código ("Já tenho um código" ou `/agenda/?codigo=XXXXXX`) ele vê, remarca ou cancela. Painel do Gabriel em `agenda/admin.html` (noindex): lista reuniões, cancela, bloqueia/desbloqueia dias ou faixas de horário.
- `agenda/agenda.js` e `agenda/agenda.css` são compartilhados pelas duas páginas (classes com prefixo `ag-` quando o nome já existe no `style.css`, ex.: `.step` e `.empty`).
- **A URL do App da Web do Apps Script fica em `agenda/config.js`** (`apiUrl`). Vazia = a página mostra aviso e botão do WhatsApp.
- Back-end: `agenda-backend/Code.gs` (Google Apps Script ligado a uma planilha com as abas Agendamentos, Config e Bloqueios, criadas pela função `configurarPlanilha()`). A pasta está no `.vercelignore` e não é publicada. O front chama com `POST` e `Content-Type: text/plain` (evita a checagem de CORS que o Apps Script não aceita).
- **Senha do painel e link do Meet não ficam no repositório**: estão nas Propriedades do script do Apps Script (`ADMIN_SENHA`, `MEET_LINK`; opcional `EMAIL_AVISO`). Avisos por e-mail ao Gabriel a cada marcação, remarcação ou cancelamento do cliente.
- Regras (valores na aba Config da planilha, padrão entre parênteses): dias e horários de atendimento (seg–sex, 09:00–18:00, pausa 12:00–13:00), duração (30 min) + intervalo (15 min), antecedência mínima para marcar (24 h), remarcar/cancelar só até X horas antes (24 h), dias à frente (30), máximo por dia (4), máximo de remarcações (2), **1 reunião por semana (seg–dom) por WhatsApp**. Horário de Brasília fixo (UTC−3).
- Os valores padrão da aba Config são sugestões: confirmar com o Gabriel os horários reais dele.
- Ao mudar o Code.gs, o Gabriel precisa colar o arquivo no Apps Script e criar uma **nova versão** da implantação (Implantar > Gerenciar implantações > editar > Nova versão); a URL continua a mesma.

## Vídeos
- `video/apresentacao-gma.mp4` (48 s): apresentação institucional (abertura com a logo, gravação do Gabriel e animação "trajetória / o que desenvolvo / como trabalho"). Fica em **Sobre mim**, entre o texto e os pilares.
- `video/presenca-digital.mp4` (1 min 21): "Por que seu negócio precisa de um site e de uma estratégia digital?". Fica em **Serviços**, logo abaixo do título e antes da lista de serviços.
- Ambos com `preload="none"` e capa em `video/*.webp`. São versões para web (H.264, CRF 27); os originais ficam fora do repositório. Estilos em `.vid` no fim do `style.css`.

## Abertura 3D (`#abertura`, antes do Início no `index.html`)
- Abertura cinematográfica controlada só pela rolagem, em Three.js. **Sem botão de pular** (pedido do Gabriel): o visitante percorre a abertura rolando.
- A logo 3D é a mesma do cabeçalho: **placa amarela com cantos arredondados** (proporção do selo `.mark i`) com GMA e "SOLUÇÕES DIGITAIS" em relevo escuro (#1A1405). Os contornos são os reais de `img/gma-logo.svg` (copiados para `intro3d-src/glyphs.js`). O travessão do A grande foi unido às pernas num contorno só (no SVG é um retângulo sobreposto, o que em 3D gerava faces duplicadas). **Flutua no espaço, sem chão**; as letras fazem sombra na placa.
- **Entrada automática** (ao abrir o site, sem rolar, 2,4 s): aparece a logo reta e grande (`.intro3d-fallback`, mesmo formato e tamanho com que a placa 3D começa); a placa 3D assume o lugar dela, segura um instante e vai para o fundo, girando e ganhando volume, até a pose inclinada. Só então aparece "Role para explorar". Quem abre a página já rolada não vê a entrada.
- Etapas (p = 0 no topo da seção, 1 no fim): placa inclinada de lado e deslocada, já com GMA e "SOLUÇÕES DIGITAIS", balançando de leve (reage ao mouse no computador) → endireita e centraliza → o interior do M se prolonga para trás e a câmera entra pela face do M → percorre o túnel com o formato da letra (faixas de luz amarelas, luz que acompanha a câmera) → no fim do túnel o desenho fica transparente no formato do M e por ali já aparece a seção Início; a câmera atravessa e o Início está no lugar, sem tela vazia.
- Como a saída se conecta ao Início: a seção tem `margin-bottom: -100svh` (o Início começa embaixo da abertura, que fica por cima com `z-index`) e, durante o túnel, o Início (e a seção seguinte) fica parado no topo por um `transform` posto pelo script (classe `intro-pin` no `<html>`). Quando a abertura termina, a rolagem continua dali sem salto. A abertura não bloqueia cliques (`pointer-events: none`).
- Sem GSAP: a rolagem é lida direto e suavizada no próprio laço de desenho (menos peso). O desenho só roda enquanto a seção está na tela e some depois da saída do túnel.
- **Fonte em `intro3d-src/`** (fora da publicação, no `.vercelignore`). O arquivo publicado é o `intro3d.js` da raiz, gerado com `cd intro3d-src && npm install && npm run build` (esbuild + three 0.187, só as partes usadas). Ao mudar a abertura, editar `intro3d-src/intro3d.js` e gerar de novo.
- Estilos no fim do `style.css` (`.intro3d…`). Altura da seção: 640vh (560vh no celular), para a animação andar devagar. A câmera segue a rolagem com suavização macia (sem trancos), em velocidade quase constante no túnel. Para ficar fluido: medidas da seção guardadas (nada de ler o layout a cada rolagem), só o Início e a seção seguinte recebem o `transform` de fixação (direto no `style`, sem variável CSS herdada), resolução e sombra mais leves, sombra parada dentro do túnel, materiais preparados no carregamento. **Freio no Início**: quem atravessa o fim da abertura rolando rápido (roda, dedo ou teclado) para no começo do Início enquanto o embalo durar (até ~1,8 s); cliques do menu não são freados. Menu e logo do cabeçalho continuam levando direto às seções.
- Segurança: só liga com WebGL e sem "reduzir movimento" (classe `has-intro3d` posta por um script curto no `<head>`). Se o arquivo não carregar ou o WebGL falhar, a seção some e o site fica exatamente como antes. Celular: resolução e sombras mais leves. Links diretos (ex.: `/#contato`) são corrigidos para parar no lugar certo.
- O título do Início ("Transformando ideias…") anima quando ele começa a aparecer pela saída do túnel (classe `intro-reveal`).
