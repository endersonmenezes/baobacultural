---
name: Associação Baobá Cultural
description: Uma roda editorial — capoeira, cultura e comunidade em Marialva, PR; paleta terrosa Areia/Casca/Terracota/Ouro/Copa, Fraunces e Archivo auto-hospedadas, círculos da roda e raízes desenhadas.
colors:
  areia: "#faf4e8"
  areia-2: "#f1e5cc"
  areia-3: "#e7d6b4"
  casca: "#4a2c1a"
  casca-2: "#6b4226"
  terracota: "#a64b2a"
  terracota-escura: "#7c331b"
  ouro: "#d9a03f"
  ouro-claro: "#f0c66f"
  ocre: "#cbac7a"
  copa: "#7a7440"
  copa-escura: "#57603a"
  argila: "#af6c5f"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.8rem, 5.6vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2rem, 3.2vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.16em"
rounded:
  pill: "999px"
  md: "6px"
  sm: "4px"
  xs: "3px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 5rem)"
  section-block: "clamp(5rem, 10vw, 9rem)"
  section-gap: "clamp(2rem, 7vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.terracota}"
    textColor: "{colors.areia}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.casca}"
    textColor: "{colors.areia}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
  nav-cta:
    backgroundColor: "transparent"
    textColor: "{colors.casca}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.15rem"
  nav-cta-hover:
    backgroundColor: "{colors.casca}"
    textColor: "{colors.areia}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1.15rem"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.casca}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
---

# Design System: Associação Baobá Cultural

## Overview

**Creative North Star: "A Roda Editorial"**

O sistema é uma roda editorial: a página abre no símbolo do baobá e se desdobra em história, atuação e território, como uma roda de capoeira que se forma devagar e acolhe quem chega. A direção é editorial imersiva — grandes manchetes em Fraunces sobre grandes áreas de cor terrosa, com filetes de roda (círculos finos) e raízes desenhadas como presença física. Nada de grade de cartões institucionais com métricas: o ritmo é de leitura contínua, com seções em faixas de cor que mudam o clima da narrativa (Areia → Areia 2 → Casca → Copa Escura → Terracota).

A personalidade é terrosa, ancestral e acolhedora, com densidade baixa e muito respiro. A metáfora central — o baobá que guarda água na seca e abriga a aldeia sob a copa — organiza tudo: raízes espelhadas nos divisores, o anel dourado da roda emoldurando o símbolo, copa e casca como cores de sustentação. O movimento é discreto: entradas suaves de rolagem, um pequeno deslize nos botões, tudo desligado com `prefers-reduced-motion`.

**Key Characteristics:**
- Paleta terrosa de 13 tons nomeados em português (Areia, Casca, Terracota, Ouro, Copa, Argila, Ocre), com proporção de uso documentada 55/18/14/8/5.
- Fraunces fala alto (display, peso 300–500, itálico emocional); Archivo cuida do dia a dia (400–700). Ambas auto-hospedadas em woff2.
- Seções em faixas de cor planas; profundidade vem de tom e linha, nunca de sombra dura.
- Círculos da roda, raízes desenhadas e numerais romanos como motivos recorrentes.
- HTML semântico legível sem JavaScript; alvos de toque ≥ 2.75rem; foco em anel Ouro.

## Colors

Uma paleta terrosa e ancestral — o barro de Marialva, o ouro do pôr-do-sol, a oliva da copa, a areia do algodão — sistematizada a partir dos assets de marca aprovados. Todas as cores, fontes, easing e gutter compartilhados têm uma única definição em `src/styles/tokens.css`.

### Primary
- **Terracota** (#a64b2a): a voz da marca. Botão principal, ênfases em itálico dentro de manchetes, ícones de linha, numerais de seção e detalhes da composição do herói (ponto no anel, linha de raízes). Na homepage é o único acento de ação.
- **Terracota Escura** (#7c331b): varante mais profunda para legendas e momentos de maior gravidade sobre fundos claros.

### Secondary
- **Ouro do Sertão** (#d9a03f): o anel da roda. Destaques cerimoniais, anel dourado ao redor do símbolo no herói, foco de teclado, scrollbars e estados ativos na barra do guia.
- **Ouro Claro** (#f0c66f): versão mais clara usada apenas sobre fundos escuros/terrosos (ênfases em Terracota e Copa Escura).

### Tertiary
- **Copa** (#7a7440): apoio — natureza viva; rótulos sociais do lockup e presença na faixa de padrão de folhas.
- **Copa Escura** (#57603a): fundo de seção (bloco Marialva) e segmento final da barra de proporção.
- **Argila** (#af6c5f): apoio quente — swatch do guia e folhas do padrão gráfico.
- **Ocre** (#cbac7a): apoio areno — folhas do padrão e detalhes gráficos do guia.

### Neutral
- **Areia** (#faf4e8): o fundo dominante; ~55% de qualquer tela clara. Cor de texto sobre Casca/Terracota/Copa Escura.
- **Areia 2** (#f1e5cc): segunda camada de fundo (seção "O Baobá", seções do guia) — transição de clima sem sair da terra.
- **Areia 3** (#e7d6b4): terceiro degrau da rampa de areia, reservado para detalhes e estados de apoio.
- **Casca** (#4a2c1a): a tinta — textos, bordas de botões, fundo do manifesto e do rodapé, barra do guia.
- **Casca 2** (#6b4226): texto de apoio sobre fundos claros (descrições de atuação) e legendas secundárias do guia.

### Named Rules
**The Proportion Rule.** Areia domina os fundos (55%), Casca conduz textos (18%), Terracota fala pela marca (14%), Ouro e Copa pontuam sem gritar (8% e 5%). Acentos nunca disputam a tela com a leitura.

**The Cordas Ceremony Rule.** As oito cores de graduação do sistema Betel (Amarelo #F2C230, Laranja #E67E22, Azul #2E5FA3, Verde #3E7C3A, Roxo #6B3FA0, Marrom #6B4226, Vermelho #C0392B, Branco #F5EFE2) pertencem à cerimônia: podem aparecer como faixa gráfica, sempre na ordem Amarelo→Branco, mesmo fora da paleta institucional.

## Typography

**Display Font:** Fraunces (com Georgia, serif) — auto-hospedada, pesos 300–600, itálico 300–400
**Body Font:** Archivo (com system-ui, sans-serif) — auto-hospedada, pesos 400–700
**Label Font:** Archivo 600 em caixa alta com espaçamento amplo (mesma família do corpo)

**Character:** Um par de vozes artesanais e objetivas. Fraunces é serifada de contraste suave, quase entalhada — fala nos títulos e nas citações, com itálico reservado para o golpe emocional. Archivo é a sans geométrica do dia a dia: textos, legendas, navegação e sinalização. Os papéis não trocam de lado.

### Hierarchy
- **Display** (Fraunces 400, `clamp(2.8rem, 5.6vw, 6rem)`, line-height 0.98, tracking −0.04em): manchetes de seção e do herói; no guia, até `clamp(4rem, 10vw, 6rem)` no h1. Uma palavra-chave vai em itálico 300, cor Terracota (ou Ouro/Ouro Claro sobre fundo escuro).
- **Headline** (Fraunces 400, `clamp(2rem, 3.2vw, 3rem)`, tracking −0.025em): títulos de itens de atuação e nomes de seção secundárias.
- **Title** (Fraunces 400, 1.75rem): títulos de cartões de valor e de blocos do guia (swatches, marcas, downloads).
- **Body** (Archivo 400, 1rem/1.65): texto corrido; medidas máximas de ~51–62ch. No guia, 16.5px com rampa própria.
- **Label** (Archivo 600, 0.68–0.85rem, caixa alta, tracking 0.08–0.28em): metadados, assinaturas ("Marialva · Paraná"), rodapés, tags de swatch e navegação do guia. Letras romanas em Fraunces itálico marcam numeração editorial (I, II, III / 01–07).

### Named Rules
**The Italic Emphasis Rule.** Dentro de uma manchete, exatamente a palavra emocional recebe Fraunces itálico 300 em Terracota — nunca negrito, nunca sublinhado. Sobre fundos escuros ou Terracota, o itálico vira Ouro/Ouro Claro.

## Layout

A homepage é uma coluna editorial de largura total com gutter fluido (`--page-gutter: clamp(1.25rem, 5vw, 5rem)`). Cada seção é uma faixa de cor plana com respiro generoso (`padding-block: clamp(5rem, 10vw, 9rem)`). Dentro das seções, blocos internos usam grid assimétrico de duas colunas `minmax(0, 1.08fr) minmax(18–20rem, 0.92fr)`, alinhados ao fim, com vão `clamp(2rem, 7vw, 8rem)` e teto de 90rem — à esquerda a manchete, à direita o lede.

O herói preenche a primeira viewport (`min-block-size: calc(100dvb − 5.5rem)`): cópia à esquerda, símbolo em grande escala à direita dentro de uma composição circular (anel de 63rem/66vw posicionado a −12vw). Seções de conteúdo: história em duas colunas, valores em três, atuação em lista de linhas, manifesto em faixa Casca, Marialva em faixa Copa Escura, convite em faixa Terracota com órbita circular.

O guia (`/design-system/`) tem gramática própria herdada do design system legado: `padding: 16vh 6vw`, teto de 1320px, seções numeradas 01–07 com rótulo lateral (`sec-num`) e corpo de fundo que muda por seção via atributo `data-bg` (Areia, Areia 2, #F5EBD8, Casca escura).

**Ritmo e densidade:** baixa densidade, linhas de texto curtas (34–62ch), blocos separados por filetes de 1px em vez de cartões. Espaçamento interno de cartões do guia: 26–48px.

**Responsivo:** três quebras — 62.5rem (grade do herói afrouxa, heading vira coluna única), 47.5rem (pilha móvel: herói em uma coluna, nav vira menu recolhido com botão "Menu", valores e pilares em coluna única, manifesto centralizado), 22.5rem (ações do herói em coluna). O guia tem quebre adicional em 37.5rem (600px). O menu móvel é controlado por JS a 760px com `aria-expanded`/`hidden`, fecha com Esc e ao clicar em link.

## Elevation & Depth

O sistema é plano por padrão. Profundidade não vem de sombra: vem de faixas de cor em tonalidade (Areia → Areia 2 → Casca → Copa Escura → Terracota), de filetes de 1px e dos círculos/raízes desenhados. Existe exatamente uma sombra no produto — um degradê suave sob o símbolo do herói — e ela é ambiente, não estrutural.

### Shadow Vocabulary
- **Hero Symbol Ambient** (`filter: drop-shadow(0 1.5rem 1.75rem rgb(74 44 26 / 14%))`): sombra difusa e quente sob o símbolo na abertura. Uso exclusivo: arte do herói.

### Named Rules
**The Flat-By-Default Rule.** Superfícies repousam planas. A única sombra permitida é a ambiente do símbolo do herói; sombras duras ou deslocadas são uso indevido (o guia as demonstra como erro na galeria "Usos indevidos").

## Shapes

A linguagem de forma mistura cápsulas e cantos quase retos. Elementos interativos — botões, CTAs da navegação, chips, botões de compartilhar — são pílulas de raio total (999px). Cartões e painéis do guia — swatches, marcas, versões, downloads, grades de aplicação — usam canto suave de 4px (6px no cartão de token e blocos de código, 3px na faixa de cordas). Nada entre 8px e 24px: ou pílula, ou quase reto.

Os motivos gráficos são circulares e lineares: o filete da roda (círculos concêntricos de 1px em Terracota ou Ouro com 12–18% de opacidade), o anel dourado do herói com seu ponto Terracota, e o divisor de raízes (três curvas de Bézier em SVG, traço 1.2, na base das aberturas). Bordas e divisores são sempre hairlines de 1px em alpha baixo (Casca 12–35% sobre claro; Areia 14–35% sobre escuro). Ícones de UI são desenhos de linha em SVG (traço 1.5–1.7, `stroke: currentColor`), nunca glifos de fonte.

## Components

### Navigation (SiteHeader)
- **Estilo:** cabeçalho fino de 5.5rem com filete inferior em Casca 16%, marca à esquerda (símbolo 48px + "Baobá Cultural" em Fraunces 1.65rem com selo "CULTURAL" em Archivo 600, tracking 0.28em).
- **Links:** Archivo 600, 0.78rem, sem sublinhado; hover e página atual animam um filete de 1px da direita para a esquerda (scale 0→1, 0.35s).
- **CTA "Participe":** pílula de 1px Casca, preenche com Casca no hover.
- **Mobile (≤760px):** botão "Menu" em pílula revela a lista em coluna com itens separados por hairlines; Esc fecha e devolve o foco; sem JS a lista permanece visível.

### Buttons
- **Shape:** pílula (999px), altura mínima 3.25rem.
- **Primary:** fundo Terracota, texto Areia, padding 0.8rem 1.4rem, Archivo 600 0.85rem; hover inverte para Casca e desliza 2px para cima (`translate 0 −2px`, 0.35s).
- **Text link:** par "frase + seta →"; a seta desliza 0.25rem no hover. Usado para ações secundárias ("Veja como atuamos", "Voltar ao início").

### Chips
- **Estilo:** pílula de 1px (Casca 35%), texto Archivo 600 12.5px em caixa alta com tracking 0.12em, padding 8px 18px; usados para os valores da essência no guia.

### Cards / Containers
- **Homepage:** não há cartões — blocos são faixas de cor e listas com filetes.
- **Guia:** cartões de canto 4px com borda 1px (Casca 16–18%) e fundo Areia: swatches de cor (amostra 190px + ficha HEX/RGB/CMYK), marcas, versões, downloads, exemplos de aplicação. Sobre a seção escura, o cartão de token usa fundo Areia 7% e borda Areia 16%.

### Signature: Hero Composition
- Abertura em duas colunas assimétricas; símbolo a 40vw/35rem dentro de `hero-ring` (anel Ouro sólido) sobre `hero-orbit` (círculos concêntricos Terracota 12–18%); legenda em placa Areia com texto Terracota Escura em caixa alta; `roots-line` em Terracota 55% encerrando a faixa.

### Signature: Editorial Bands
- **Manifesto:** faixa Casca com selo negativo e citação em Fraunces 300, itálico Ouro na palavra-chave.
- **Marialva:** faixa Copa Escura com assinatura em caixa alta sobre filete Areia 35%.
- **Participe:** faixa Terracota com órbita Areia 18–25%, símbolo mono a 9% de opacidade em escala de cinza, texto centralizado.

### Guia da Marca (padrões públicos)
- Barra de ferramentas fixa (Casca) com índice âncora das 7 seções, link ativo com filete Ouro de 2px, botão "Copiar link do guia" (pílula Ouro, preenche no hover) com status `aria-live`; corpo do fundo transiciona entre as cores de seção; padrão de folhas em elipses (Copa, Ouro, Ocre, Areia, Copa Escura) como faixa gráfica; mockups de aplicação tratados como ilustrações da identidade, não registros documentais.

## Do's and Don'ts

### Do:
- **Do** abrir páginas com manchete Fraunces em duas linhas e uma palavra em itálico Terracota (Ouro sobre fundo escuro).
- **Do** respeitar a proporção de cor 55/18/14/8/5 (Areia/Casca/Terracota/Ouro/Copa) e mudar o clima por faixas de cor, não por cartões.
- **Do** usar pílulas (999px) para ações e chips, cantos de 4px para cartões do guia, e hairlines de 1px para separar blocos.
- **Do** renderizar o símbolo como SVG, com área de proteção igual à altura do anel da roda (x) e tamanho mínimo de 24px digital / 12mm impresso.
- **Do** manter alvos de toque ≥ 2.75rem, anel de foco Ouro de 3px com deslocamento de 5px, skip link e conteúdo integral funcional sem JavaScript.
- **Do** respeitar `prefers-reduced-motion`: sem animações espaciais nem rolagem suave; transições de cor podem permanecer.

### Don't:
- **Don't** trocar os papéis tipográficos: Fraunces nunca vira texto corrido e Archivo nunca vira manchete.
- **Don't** usar sombras para erguer superfícies; sombra dura ou deslocada é uso indevido da marca (ver galeria do guia).
- **Don't** deformar, esticar, recolorir ou rotacionar o símbolo, nem aplicá-lo sobre fundos de baixo contraste; efeitos ficam restritos à sombra ambiente prevista para a composição do herói.
- **Don't** usar as cores das cordas fora da ordem cerimonial Amarelo→Branco ou como acento decorativo fora de contextos de graduação.
- **Don't** empilhar rótulos de seção sobre as manchetes: manchetes ficam sozinhas com a ênfase em itálico; no guia, a numeração (01–07) acompanha o título lateralmente.
- **Don't** publicar contatos, horários, eventos ou canais não confirmados — a marca convida, mas não inventa compromissos.
