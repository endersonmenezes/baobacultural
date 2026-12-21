# Associação Baobá Cultural

Site público da Associação Baobá Cultural, com capoeira, cultura e ação social em Marialva, Paraná.

## Rotas

- `/` — homepage institucional.
- `/design-system/` — guia público da marca, com cores, tipografia, aplicações e downloads.

## Tecnologia

- Astro 7.5.2, com saída estática.
- Node.js 22.23.4 ou superior.
- npm para instalação reproduzível pelo lockfile.
- GitHub Actions e GitHub Pages para build e hospedagem.

## Desenvolvimento

```bash
npm ci
npm run dev
```

O servidor de desenvolvimento fica disponível no endereço informado pelo Astro.

## Build e preview

```bash
npm run build
npm run preview
```

O build é gerado em `dist/`. Antes de publicar alterações, execute:

```bash
npm ci
npm run build
```

## Estrutura

```text
src/
  components/       Cabeçalho e rodapé compartilhados
  layouts/          Estrutura HTML e metadados
  pages/            Homepage e design system
  scripts/          Melhorias progressivas em JavaScript
  styles/           tokens.css como fonte única dos tokens e estilos das páginas
public/
  assets/           Símbolos, mockups, fontes e licenças
  CNAME             Domínio customizado do GitHub Pages
.github/workflows/  Build e deploy automatizados
docs/               Documentos de produto e planejamento
```

## Deploy

O workflow `.github/workflows/deploy.yml` é executado em pushes na branch `main` e também pode ser iniciado manualmente por `workflow_dispatch`. Ele instala dependências com `npm ci`, compila o site e publica `dist/` no GitHub Pages.

A configuração do repositório deve usar **GitHub Actions** como origem do GitHub Pages. O arquivo `public/CNAME` configura `baobacultural.com.br` durante o deploy.

## DNS

O apex `baobacultural.com.br` usa registros A para:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

O endereço `www.baobacultural.com.br` usa CNAME para `endersonmenezes.github.io`.

## Assets e fontes

Os símbolos e mockups estão centralizados em `public/assets/`. Os mockups são aplicações ilustrativas da identidade visual.

Fraunces e Archivo são hospedadas localmente em WOFF2 para reduzir dependência de terceiros e evitar mudanças de layout durante a carga. Suas licenças OFL estão em `public/assets/fonts/`.

O pacote npm do site é privado e usa `UNLICENSED` até que uma licença de código seja escolhida. Essa marcação não altera as licenças OFL das fontes.
