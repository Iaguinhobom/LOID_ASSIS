# LOID NEXUS — pacote de redesign visual

Este pacote contém uma camada de estilo futurista para a versão do repositório `Iaguinhobom/LOID_ASSIS` que foi inspecionada em 12/12/2026.

## O que muda
- Fundo escuro em camadas com grade técnica sutil e luzes ambientais vermelhas/violeta.
- Sidebar e barra superior com efeito glassmorphism.
- Superfícies de painel mais profundas, bordas discretas e brilho controlado.
- Hero do dashboard com iluminação, gradientes e animação suave.
- Estados de foco acessíveis, hover refinado, rolagem personalizada e responsividade mobile.
- Respeito à preferência `prefers-reduced-motion`.

## Como aplicar
1. Faça backup/commit do estado atual do repositório.
2. Extraia os arquivos do ZIP diretamente na raiz do projeto (o `apply-design.mjs` deve ficar ao lado de `package.json`).
3. Execute `node apply-design.mjs` na raiz do projeto.
4. Rode `npm run lint` e `npm run build`.
5. Confira dashboard, agentes, chat, Tool Center, Teams e menus em tela grande e no celular.
6. Só então faça commit/push e publique no Cloudflare.

O script aplica somente classes auxiliares pequenas em `App.tsx`, `Header.tsx`, `Sidebar.tsx` e `DashboardView.tsx`, e instala o tema em `src/index.css`. Ele valida todos os trechos antes de gravar e interrompe se encontrar uma folha CSS já personalizada, para evitar apagar alterações que tenham sido feitas depois da versão analisada.

## Limite importante
O pacote não foi publicado automaticamente no GitHub nem no site. A integração conectada permitiu leitura, mas recusou a gravação (HTTP 403). É necessário aplicar e testar o patch no repositório antes de publicar.
