# Design da homepage — Associação Baobá Cultural

Data: 21 de dezembro de 2026

## Intenção

Criar a primeira homepage pública da Associação Baobá Cultural, apresentando seu trabalho com capoeira, cultura e ação social em Marialva, Paraná. A página deve acolher quem chega, comunicar a ancestralidade e a força comunitária da marca e convidar o visitante a conhecer e participar.

## Público e objetivo principal

- Moradores de Marialva e região, famílias, capoeiristas, parceiros e apoiadores.
- Prioridade escolhida: conhecer a associação e sentir-se convidado a participar.
- A primeira versão não terá inscrições, agenda ou doações porque não foram fornecidos canais, horários, endereços ou dados operacionais confirmados.

## Escopo

### Incluído

- Homepage institucional, responsiva e em português do Brasil, publicada em `/`.
- Design system aprimorado e público em `/design-system/`, mantendo o sistema visual existente e facilitando consulta, compartilhamento e downloads pela comunidade.
- Identidade baseada nos símbolos, nas cores e nas aplicações existentes em `assets/`.
- Navegação por âncoras na homepage e navegação cruzada entre as duas rotas.
- Configuração do repositório e do GitHub Pages para `baobacultural.com.br`.
- Metadados essenciais para compartilhamento e busca.

### Fora do escopo

- Novas páginas além da homepage e do design system, blog, agenda, área administrativa, formulários e integrações de pagamento.
- Publicação de telefone, e-mail, endereço, horários ou perfis sociais não confirmados.
- Coleta de fotografias ou de novos documentos históricos nesta etapa.
- Alteração dos arquivos do design system e das artes originais.

O inventário visual desta versão é o conjunto já presente em `assets/`. Os mockups serão tratados como ilustrações da identidade, e não como registros documentais de eventos. A base factual disponível é o material já presente no repositório; a narrativa será concisa e não presumirá acesso aos documentos mencionados em `plan.md` que não estão na pasta.

### Critérios de qualidade

- A associação e Marialva devem ser identificadas imediatamente.
- A página deve funcionar em celular e desktop, com navegação por teclado e movimento reduzido.
- Nenhum conteúdo essencial pode depender de animação ou JavaScript.
- A implantação deve servir a homepage na raiz do domínio.

## Conteúdo e estrutura

1. **Cabeçalho**: marca Baobá Cultural e links para `O Baobá`, `O que fazemos`, `Marialva` e `Participe`. Menu móvel acessível.
2. **Abertura**: chamada editorial sobre capoeira, cultura e comunidade; símbolo principal em grande escala; Menção a Marialva, PR e mais de 15 anos de trabalho; convite para conhecer a história.
3. **O Baobá**: a árvore como metáfora de memória, resistência e acolhimento. Apresentação da trajetória de Mestre Pajé, Professora Tanajura, Graduado Pimentão e Rosi, conforme o material existente.
4. **O que fazemos**: três frentes — capoeira, cultura e ação social — com textos institucionais, sem números de atendimento ou promessas não comprovadas.
5. **Manifesto visual**: faixa escura com a frase “Sob a copa, todos cabem” e o selo existente.
6. **Marialva**: destaque para o início do projeto na cidade e uso do banner existente como imagem ilustrativa da identidade em uma roda de capoeira, sem apresentar o Festival Baobá como evento confirmado.
7. **Participe**: convite textual para integrar a comunidade e acompanhar os próximos passos. Não haverá botão de contato até que um canal oficial seja fornecido.
8. **Rodapé**: Associação Baobá Cultural, Marialva — Paraná, navegação da página e acesso ao design system.

9. **Design system público**: preservar as seções de essência, marca, cores, tipografia, elementos, aplicações e tokens. Atualizar o nome público para Associação Baobá Cultural, adicionar retorno à homepage, metadados, navegação responsiva e cópia do link do guia. Manter os downloads dos arquivos de marca e usar o endereço `/design-system/` para compartilhamento.

## Organização do repositório

- `src/pages/index.astro`: homepage pública.
- `src/pages/design-system/index.astro`: guia público da marca.
- `src/layouts/`, `src/components/` e `src/styles/`: estrutura, componentes e estilos compartilhados.
- `public/assets/`: origem única dos símbolos e mockups usados pelas duas rotas.
- `.github/workflows/`: build e deploy estático no GitHub Pages.
- `docs/`: documentos de produto, design e planejamento.
- Remover somente duplicações exatas após verificar seu conteúdo; preservar os materiais de origem no destino organizado.

## Direção visual

Direção escolhida: **editorial imersiva**.

- Tipografia Fraunces para títulos e Archivo para textos, mantendo o design system existente.
- Paleta Areia, Casca, Terracota, Ouro e Copa, com contraste suficiente para leitura.
- Composição assimétrica, títulos grandes, linhas finas, motivos circulares da roda e raízes desenhadas como detalhes.
- Símbolos SVG para nitidez e PNG/JPG somente onde agregarem à composição.
- Animações discretas de entrada e pequenos movimentos no símbolo, desativadas por `prefers-reduced-motion`.
- Sem efeitos que prejudiquem leitura, desempenho ou navegação.

### Alternativas consideradas

- **Editorial imersiva — escolhida**: expressa melhor a história e a identidade, aproveitando os assets como parte da experiência.
- **Institucional direta**: cartões compactos e leitura mais utilitária; seria adequada a um portal com muitos serviços, mas menos expressiva para esta estreia.
- **Adaptação direta do design system**: reutilizaria a página existente, mas sua estrutura de documentação técnica não atende ao público da associação.

## Implementação

- Site estático gerado com **Astro 7.5.2**, escolhido pelo usuário, usando Node 22.23.4 ou superior e npm.
- Componentes e layouts compartilhados para cabeçalho, rodapé e metadados; páginas em `src/pages/` e estilos em `src/styles/`.
- Assets públicos centralizados em `public/assets/`; conteúdo compilado para `dist/` e publicado por GitHub Actions.
- A homepage ficará em `src/pages/index.astro` e o design system em `src/pages/design-system/index.astro`.
- O nome público seguirá a solicitação atual: **Associação Baobá Cultural**, mesmo onde o material antigo usa “Baobá Social”.
- HTML semântico, hierarquia de títulos, textos alternativos, foco visível, alvos de toque adequados e menu com estado anunciado a leitores de tela.
- Imagens dimensionadas e carregamento tardio abaixo da primeira dobra.
- URLs relativas e arquivo `.nojekyll` para publicação estática.

## Repositório, domínio e publicação

- Repositório existente: `https://github.com/endersonmenezes/baobacultural`.
- Branch principal: `main`.
- Definir descrição e URL do repositório para o projeto e o domínio.
- Criar `public/CNAME` contendo `baobacultural.com.br`.
- Publicar o conteúdo compilado de `dist/` por GitHub Actions após pushes na `main`, com `npm ci` e `npm run build`.
- Ativar HTTPS obrigatório quando o certificado estiver disponível.
- O DNS do apex já aponta para os quatro endereços IPv4 do GitHub Pages e `www.baobacultural.com.br` já é CNAME para `endersonmenezes.github.io`; preservar essa configuração e validar a resolução após o deploy.
- A aprovação deste design inclui autorização para commit e push da homepage e das configurações necessárias ao deploy solicitado.

## Verificação

- Servir o site localmente e testar a homepage real em navegador.
- Conferir desktop e celular, menu, âncoras, foco, movimento reduzido, imagens e erros de console/rede.
- Validar HTML, links e caminhos de assets com as ferramentas disponíveis.
- Após publicação, conferir o build do GitHub Pages, a URL fornecida pelo GitHub e o domínio customizado quando o DNS responder.

## Decisões deixadas ao implementador

- Detalhes finais de espaçamento, enquadramento das imagens e desenho dos ornamentos.
- Organização dos arquivos CSS e JavaScript dentro da estrutura estática existente.
- Texto exato das chamadas, preservando os fatos e limites definidos acima.
