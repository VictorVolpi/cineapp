# CineApp — Plataforma de Streaming

## 🔗 [Ver demo ao vivo → cinevolpi.netlify.app](https://cinevolpi.netlify.app/)

Front-end de uma plataforma de streaming com tema escuro e layout responsivo, construído com React, TypeScript e Vite. Na interface, a marca fictícia se chama **VOLPI CINE+**.

> **Projeto de portfólio, para fins de demonstração.** Não há back-end, contas reais, assinaturas nem hospedagem de filmes ou episódios. A reprodução usa apenas vídeos incorporados do YouTube.

## Funcionalidades

**Entrada**
- Abertura animada com som sintetizado pela Web Audio API.
- Tela de boas-vindas com composição de pôsteres e chamadas para cadastro e login.
- Telas de login e cadastro **simuladas**, com validação de formulário no navegador. Nenhum dado é enviado ou armazenado.

**Perfis**
- Seleção de perfil.
- Criação, edição e exclusão de perfis, com escolha de avatar e cor.

**Navegação e catálogo**
- Página inicial com destaque, trailer de fundo com controle de som e fileiras horizontais.
- Catálogo com 91 títulos em cinco categorias: **filmes, séries, animes, desenhos (animações) e novelas**.
- Busca por título e filtros por categoria.
- Prévia do trailer ao passar o mouse sobre um card.
- Painel de notificações e menu lateral.

**Reprodução**
- Player com trailer ou vídeo incorporado via `youtube-nocookie.com`.
- Sinopse, gênero, ano, duração e classificação indicativa.
- Botões de lista, favorito e compartilhamento (cópia do link).

### Escopo da demonstração

O estado fica somente em memória e é reiniciado ao recarregar a página. Notificações, opções de ajustes do perfil, plano, lista e favoritos são elementos de interface, sem persistência.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | React 18 |
| Linguagem | TypeScript 5 |
| Build | Vite 5 |
| Estilo | Tailwind CSS 3 |
| Ícones | Lucide React |
| Qualidade | ESLint |
| Deploy | Netlify (demo); configuração para Vercel incluída |

## Executando localmente

Requisitos: Node.js 18.18 ou superior e npm.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |
| `npm run preview` | Visualização local do build |
| `npm run lint` | Análise estática com ESLint |

Não são necessárias variáveis de ambiente nem chaves de API.

## Estrutura

```text
public/            Pôsteres, avatares e imagens
src/
├── components/    Navbar, Sidebar, Footer, MovieCard, MovieRow
├── hooks/         Estado de navegação, perfis e busca
├── lib/           Catálogo de dados e validação de URLs do YouTube
├── pages/         Abertura, WelcomePage, AuthPage, Perfis, Home, Catalogo, Assitir
├── App.tsx        Composição e navegação entre telas
└── main.tsx       Ponto de entrada
```

## Segurança

- Nenhuma credencial no código.
- URLs de vídeo validadas antes da incorporação.
- Cabeçalhos de segurança para deploy na Vercel definidos em `vercel.json` (CSP, HSTS, `X-Frame-Options`, entre outros).

## Direitos autorais

Os títulos, pôsteres, marcas e vídeos pertencem aos respectivos titulares e aparecem apenas para ilustrar a interface. Este projeto não tem afiliação com nenhum deles.
