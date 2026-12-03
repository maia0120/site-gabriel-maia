# Site pessoal — Gabriel Maia Araújo

Site estático de uma página (one page): `index.html` + pasta `img/`. Sem framework e sem etapa de build.
Uso: apresentação pessoal, portfólio e link da bio (Instagram/TikTok). Hospedagem planejada: GitHub + Vercel (preset "Other", sem build).

## Onde editar o conteúdo
Tudo o que muda com frequência fica no bloco **CONTEÚDO EDITÁVEL**, no início do `<script>` do `index.html`:
- `PROJETOS`: portfólio (há um modelo comentado). Campos vazios não aparecem na página.
- `CERTIFICADOS`: os três cursos do Instituto SIESP (2026, 144 h cada), com imagem e miniatura em `img/`.
- `CONTATOS`: WhatsApp preenchido ((11) 99382-8372); Instagram e TikTok ainda vazios (não aparecem). **Sem e-mail**, por decisão do Gabriel. O link do WhatsApp abre com mensagem pronta citando o serviço ou a ideia escolhida no site.
- `PLANOS` e `SAAS_URL`: dados do SaaS.

## Regras do briefing (respeitar sempre)
- Visual escuro, editorial, com personalidade. Nada de cara de site genérico de IA: sem gradientes roxos/azuis, brilhos, glassmorphism exagerado, elementos flutuantes ou grades repetitivas de cartões.
- Paleta: grafite `#121316`, off-white `#F4F1EA`, faixa clara `#F1EEE6`, destaque amarelo `#FFC83D` (usado com moderação).
- Tipografia: Bricolage Grotesque (títulos e interface) e Newsreader (citações).
- **Nunca inventar** projetos, clientes, depoimentos, instituições, datas, telas ou funcionalidades.
- Gabriel não é programador tradicional: ele desenvolve conduzindo ferramentas de IA (Claude, ChatGPT, Gemini, Lovable). Não exagerar experiência nem prometer resultados de marketing.
- Sem fotografia pessoal.

## SaaS em destaque
Gestor para Negócios & Pessoal: https://gestor-financeiro-two-flame.vercel.app/
- Planos (conforme a plataforma): Mensal R$ 26,99; Semestral R$ 134,95 (R$ 22,49/mês); Anual R$ 242,91 (R$ 20,24/mês); 7 dias grátis.
- O briefing original dizia R$ 214,91 no anual; o site usa o valor da plataforma.
- As capturas em `img/painel.webp`, `img/previsao.webp` e `img/consultor.webp` são reais, com dados fictícios de demonstração.
- O consultor com IA é ferramenta de apoio: não apresentá-lo como contador ou consultor profissional.

## Serviços (seção `#servicos`, depois de "Sobre mim")
Dois grupos em lista editorial que abre ao clicar: **Construir no digital** (Sites, Landing pages, Sistemas com IA) e **Apresentar e planejar** (Apresentações e propostas, Planejamento de Instagram). Os botões "Quero…" levam ao contato e mostram o serviço escolhido.
- Os serviços de apresentações e Instagram vêm de trabalhos reais feitos para clientes, mas **sem autorização para exibir**: não citar nomes de clientes, empresas ou mostrar os materiais até o Gabriel liberar.
- Sem promessas de seguidores, vendas ou faturamento.

## Recursos interativos já implementados
Laboratório de ideias no topo (etapas do processo, inclusive apresentação e Instagram), lista de serviços expansível, abas em Conhecimentos, certificados com visualização ampliada, filtros e detalhes no portfólio, alternância das telas do SaaS, simulador "quanto sobrou?" (ilustrativo), seletor de planos, barra de progresso de leitura e destaque da seção atual no menu.

## Pendências
- Links do Instagram e do TikTok do Gabriel.
- O briefing original chegou cortado na seção de portfólio ("Enquanto não…"): confirmar com ele o comportamento final do portfólio e da seção de contato.
- Confirmar o nome oficial do curso listado como "Gestão Empresarial".
- Novos projetos do portfólio, conforme forem concluídos e autorizados.
