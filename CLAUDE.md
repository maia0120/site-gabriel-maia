# Site pessoal — Gabriel Maia Araújo

Site estático sem framework e sem etapa de build: `index.html` (página principal), `gestor.html` (página completa do SaaS), `style.css` e `app.js` (compartilhados pelas duas páginas) + pasta `img/`.
Uso: apresentação pessoal, portfólio e link da bio (Instagram/TikTok). Hospedagem planejada: GitHub + Vercel (preset "Other", sem build).

## Logo
A logo do cabeçalho é o arquivo vetorial `img/gma-logo.svg` (GMA + "SOLUÇÕES DIGITAIS" na mesma largura, cor #1A1405), igual à das redes sociais, dentro do quadro amarelo `.mark i`. Não voltar a montar a logo com texto em CSS: no celular (Android) o navegador aumenta fontes muito pequenas e o "SOLUÇÕES DIGITAIS" ficava espremido.

## Onde editar o conteúdo
Tudo o que muda com frequência fica no bloco **CONTEÚDO EDITÁVEL**, no início do `app.js`. Cada parte do script só roda se a seção dela existir na página (ex.: laboratório, certificados e portfólio só no `index.html`; telas, simulador e planos só no `gestor.html`).
- `PROJETOS`: portfólio (há um modelo comentado). Campos vazios não aparecem na página.
  Em Sistemas, além do Gestor, está o **Simulador de site** (https://seusite-gma.vercel.app/, repositório `maia0120/seusite-gma`, projeto próprio; capturas em `img/proj-simulador-*.webp`).
  Logo depois vem o **Simulador de cardápio** (`CARDAPIO_URL` = https://seucardapio-gma.vercel.app/, repositório `maia0120/seucardapio-gma`, projeto próprio; capturas reais da tela inicial e da etapa Produtos em `img/proj-cardapio-*.webp`).
  Já inclui, além do Gestor, quatro sites para clientes liberados pelo Gabriel: Ely Fashion Hair, Adequar Ambientes Planejados, Big Lar e Studio Val Fashion (capturas em `img/proj-*.webp`). Ferramentas e "problema" ficaram vazios porque não foram informados. Cada um desses sites tem no rodapé um bloco "Site desenvolvido por:" com o botão amarelo pulsante "GMA Soluções Digitais", que leva a https://site-gabriel-maia.vercel.app/.
- `CERTIFICADOS`: os três cursos do Instituto SIESP (2026, 144 h cada), com imagem e miniatura em `img/`.
- `CONTATOS`: WhatsApp preenchido ((11) 99382-8372); TikTok ainda vazio (não aparece). **Sem e-mail**, por decisão do Gabriel. O link do WhatsApp abre com mensagem pronta citando o serviço ou a ideia escolhida no site.
- `INSTAGRAM_URL`: @gabrielmaia.solucoes. **Não é canal de contato** (o contato é só pelo WhatsApp): aparece num bloco próprio logo abaixo do cartão amarelo de Contato (separado dele, com o texto deixando claro que orçamentos são pelo WhatsApp) e no rodapé das duas páginas. Nunca dentro do cartão de Contato nem na lista de canais.
- `TIKTOK_URL`: @gabrielmaia.solucoes. Mesma regra do Instagram (não é canal de contato): botão "TikTok" ao lado do "Instagram" nos blocos "Acompanhe… no Instagram e no TikTok" (classe `.tt-link`) e no rodapé das duas páginas. O TikTok de `CONTATOS` continua vazio.
- `PLANOS` e `SAAS_URL`: dados do SaaS.

## Página "O que você quer criar?" (`projeto/index.html`, endereço /projeto)
O cliente marca **Site** e/ou **Cardápio digital** com o botão (+) e toca em Continuar: só site → simulador de site; só cardápio → simulador de cardápio; os dois → `SIMULADOR_URL?combo=cardapio` (o mesmo destino de "Site + cardápio"). Lá ele escolhe montar ou pedir para o Gabriel fazer do zero. `?servico=site` ou `?servico=cardapio` chega com o item marcado. Destino de "Quero um projeto" (portfólio, `PROJETO_URL` no `app.js`), "Quero um site", "Quero uma landing page", "Quero um cardápio" e do link "Conte sobre o seu projeto" do rodapé das duas páginas. Os endereços dos simuladores estão repetidos no script da página. "Quero um sistema", "Quero uma apresentação" e "Quero organizar minhas redes sociais" continuam como estavam.

## Página de briefing (`briefing/index.html`, endereço /briefing)
Formulário curto ("Conte sobre o seu projeto") para o link da mensagem de ausência do WhatsApp Business. O cliente escolhe o serviço (site, apresentação, redes sociais ou outra ideia), as perguntas mudam conforme a escolha, e o botão final abre o WhatsApp (5511993828372) com as respostas formatadas. Não tem servidor: nada é guardado fora do aparelho (só um rascunho no localStorage). Não pede preço nem fotos; fotos vão depois pela conversa. Os modelos citados são só os do portfólio. Link discreto no rodapé das páginas.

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
**Dois jeitos de começar** (bloco `#comecar`, logo depois do vídeo): duas colunas, "Eu monto do meu jeito" (simuladores) e "Quero que o Gabriel faça do zero" (formulário curto), cada uma com Site, Cardápio digital e Site + cardápio. Os links são montados em `LINKS_SIM` no `app.js` a partir de `SIMULADOR_URL` e `CARDAPIO_URL` (https://seucardapio-gma.vercel.app/, repositório `maia0120/seucardapio-gma`): eu monto → simulador, cardápio ou `?combo=cardapio` no simulador de site; Gabriel faz → `?caminho=gabriel` em cada simulador ou `?combo=gabriel` no de cardápio (formulário único). Preços não aparecem aqui: ficam nos `js/precos.js` dos simuladores.
O serviço **Cardápio digital** é o 02 de "Construir no digital" (o botão "Quero um cardápio" leva à página `/projeto` com o cardápio já marcado).
Dois grupos em lista editorial que abre ao clicar: **Construir no digital** (Sites, Cardápio digital, Landing pages, Sistemas com IA) e **Apresentar e planejar** (Apresentações e propostas, Planejamento / estratégia de redes sociais). "Quero um site", "Quero uma landing page", "Quero um cardápio", o "Quero um projeto" do portfólio e o link "Conte sobre o seu projeto" do rodapé levam à página `/projeto`; os outros botões "Quero…" levam ao **Simulador de site** (`SIMULADOR_URL` = https://seusite-gma.vercel.app/, projeto separado). A página `briefing/` continua existindo, mas nenhum botão aponta mais para ela.
- Os serviços de apresentações e redes sociais vêm de trabalhos reais feitos para clientes, mas **sem autorização para exibir**: não citar nomes de clientes, empresas ou mostrar os materiais até o Gabriel liberar.
- Exceção liberada pelo Gabriel: as 2 apresentações de propostas em Facilities estão no portfólio (`img/proj-facilities-a-*.webp` e `img/proj-facilities-b-*.webp`, um cartão para cada) **com nomes, logotipos, fotos de pessoas reais e textos internos borrados**. Nunca usar as versões sem borrão nem citar o nome da empresa ou das pessoas.
- Exceção liberada pelo Gabriel (com permissão da dona): o planejamento de Instagram de um salão está no portfólio (`img/proj-estrategia-*.webp`), com contatos, endereço e nomes pessoais borrados.
- Sem promessas de seguidores, vendas ou faturamento.

## Recursos interativos já implementados
**Redes sociais, não "Instagram":** o serviço se chama "Planejamento / estratégia de redes sociais" em todo o site e no briefing. "Instagram" só aparece nos links do perfil do Gabriel (Instagram/TikTok).

**Ordem da página (index.html):** Início (hero), Serviços, Projetos, Meu SaaS, Contato, Sobre mim, Conhecimentos, rodapé. O menu do topo segue a mesma ordem.

Laboratório de ideias no topo (etapas do processo, inclusive apresentação e redes sociais), lista de serviços expansível, abas em Conhecimentos, certificados com visualização ampliada, portfólio em **três carrosséis 3D (coverflow)**, nesta ordem: "Portfólio de sites" (categoria `sites`), "Estratégias e apresentações" (categoria `design`) e "Sistemas" (categoria `sistemas`). Com 1 projeto o bloco mostra um cartão fixo, sem setas nem bolinhas; com 2 ou mais o carrossel liga sozinho. `#projetos` tem `overflow-x:clip` para nenhum carrossel criar rolagem lateral, com setas, bolinhas, arrastar no celular/mouse e teclado; "Ver detalhes" abre o diálogo (a ordem da lista `PROJETOS` é a ordem no carrossel; sem filtros nem "Ver mais projetos"), alternância das telas do SaaS, simulador "quanto sobrou?" (ilustrativo), seletor de planos, barra de progresso de leitura e destaque da seção atual no menu.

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
- **Animação automática de abertura** (~9 s, em Three.js), não controlada pela rolagem: a pedido do Gabriel, a rolagem por etapas (com ímã/freio) foi trocada por uma animação só. **A rolagem da página fica travada enquanto ela roda** (classe `intro-playing` no `<html>` + bloqueio de roda, dedo e teclado) e é liberada quando a câmera sai do túnel, já no topo do Início. Sem botão de pular.
- A logo 3D é a mesma do cabeçalho: **placa amarela com cantos arredondados** (proporção do selo `.mark i`) com GMA e "SOLUÇÕES DIGITAIS" em relevo escuro (#1A1405). Os contornos são os reais de `img/gma-logo.svg` (copiados para `intro3d-src/glyphs.js`). O travessão do A grande foi unido às pernas num contorno só (no SVG é um retângulo sobreposto, o que em 3D gerava faces duplicadas). **Flutua no espaço, sem chão**; as letras fazem sombra na placa.
- Sequência (linha do tempo `TEMPO` no `intro3d.js`, em ms → p): logo reta e grande (`.intro3d-fallback`, mesmo tamanho e formato com que a placa 3D começa) → vai para o fundo girando e ganhando volume até ficar inclinada (0,45–2,85 s) → volta para o centro, de frente (3,3–4,7 s) → G e A se afastam, o interior do M se prolonga para trás e a câmera entra pela face do M (5,1–6,5 s) → percorre o túnel com o formato da letra (faixas de luz amarelas, luz que acompanha a câmera) → no fim do túnel o desenho fica transparente no formato do M e por ali já aparece o Início (com o cabeçalho) → a câmera atravessa (~9,1 s), a abertura some e a página é liberada.
- A abertura é uma camada fixa por cima da página (`position: fixed`, `z-index: 100`, sem ocupar espaço). O Início fica no lugar normal embaixo dela; o título "Transformando ideias…" anima quando ele começa a aparecer pela saída (classe `intro-reveal`). Ao terminar, o WebGL é liberado.
- **Fonte em `intro3d-src/`** (fora da publicação, no `.vercelignore`). O arquivo publicado é o `intro3d.js` da raiz, gerado com `cd intro3d-src && npm install && npm run build` (esbuild + three 0.187, só as partes usadas). Ao mudar a abertura, editar `intro3d-src/intro3d.js` e gerar de novo. Para mudar tempos, ajustar `TEMPO` e `DURACAO_ENTRADA`.
- Estilos no fim do `style.css` (`.intro3d…`). Materiais preparados no carregamento (sem engasgo na entrada do túnel); resolução e sombra mais leves no celular.
- Segurança (script curto no `<head>`): só roda com WebGL, sem "reduzir movimento" e **sem link direto para uma seção** (ex.: `/#contato` abre direto na seção, sem abertura). Se o arquivo não carregar, o WebGL falhar ou a abertura não começar em 7 s (internet lenta), a camada some e o site fica liberado, exatamente como antes.
