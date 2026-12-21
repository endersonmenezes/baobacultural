# Plano de Execução — Design System da Associação Baobá Social

## Contexto
- Cliente: Associação Baobá Social (Marialva, PR) — capoeira, ação social, 15+ anos de trabalho com Mestre Pajé, Professora Tanajura, Graduado Pimentão e Rosi.
- Insumos: `História Da Capoeira Em Marialva.md` (ancestralidade, resiliência, árvore da memória), 5 logos de referência (WhatsApp), Estatuto Social.
- Entregável principal: **Design System completo em formato de site** (fundação para o futuro site da associação) + proposta de redesign da logo + aplicações (banners, eventos, brindes, camisetas).

## Estágio 1 — Análise e Fundamentos da Marca
- Ler materiais enviados; extrair a essência: Baobá = ancestralidade, resiliência, memória, comunidade sob a copa; Capoeira = roda, berimbau, ginga, jogo.
- Output: território de marca (conceito, valores, tom).

## Estágio 2 — Direção Criativa
- Skill: `musepool` (inspiração de design, anti-slop) — carregar antes de desenhar o site.
- Definir: conceito da nova logo (Baobá + Roda de Capoeira + Berimbau), paleta de cores (terrosos/ancestrais), tipografia, elementos gráficos de apoio.

## Estágio 3 — Geração de Assets Visuais
- Skill/plugin: `image_generation` — gerar:
  - Símbolo principal (Baobá estilizado com roda/berimbau, estilo flat vector, fundo transparente)
  - Mockups de aplicações: banner de evento, camiseta, caneca/brinde, crachá
- Tipografia e lockups montados em SVG/CSS para precisão do texto.

## Estágio 4 — Construção do Site do Design System
- Site estático (HTML/CSS/JS, pasta `baoba-design-system/` com `index.html`).
- Seções: Capa, Essência da Marca, Logo (nova proposta + versões + área de proteção + usos indevidos), Paleta de Cores, Tipografia, Elementos Gráficos, Aplicações (banners, eventos, camisetas, brindes), Guia para o futuro site (tokens CSS prontos).
- Design premium, responsivo, em português.

## Estágio 5 — Entrega
- `website_version_manager` (action: build_version, type: html) para preview.
- Resposta final em português com REF tags dos arquivos.
