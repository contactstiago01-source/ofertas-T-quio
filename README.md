# Ofertas Tóquio

Plataforma em evolução para pesquisa, curadoria, gestão de ofertas e marketing de afiliados, com supervisão humana obrigatória.

## Prévia pública para conferência

A interface está sendo publicada pela branch `desenvolvimento-ofertas-T-quio` no GitHub Pages:

- URL prevista: https://contactstiago01-source.github.io/ofertas-T-quio/

Esta prévia é somente visual. Não contém autenticação, não conecta ao banco, não recebe credenciais e não executa operações comerciais. Não informe tokens, senhas ou dados pessoais nesta página.

## Stack atual

- Frontend: React 18, TypeScript e Vite.
- API: Node.js, Fastify, Zod e Prisma.
- Banco: PostgreSQL.
- Ambiente local: Docker Compose.

## Execução local no Windows 11

1. Instale Node.js LTS e Docker Desktop.
2. Abra o PowerShell na pasta do projeto.
3. Crie seu arquivo privado de ambiente: `Copy-Item .env.example .env`.
4. Inicie o PostgreSQL: `docker compose up -d db`.
5. No terminal, entre em `backend`, instale dependências com `npm install`, valide o Prisma com `npm run prisma:validate`, gere o cliente com `npm run prisma:generate`, execute a migração com `npm run prisma:migrate -- --name init` e inicie com `npm run dev`.
6. Em outro terminal, entre em `frontend`, execute `npm install` e `npm run dev`.
7. Acesse `http://localhost:5173`.

## Limitações conhecidas

- Login administrativo e RBAC ainda precisam ser implementados antes de conectar dados reais.
- A API atual não deve ser exposta publicamente até receber autenticação, autorização, rate limiting e auditoria.
- Integrações com marketplaces e redes sociais dependem de documentação oficial, credenciais e homologação.
- Não há publicação automática. Cada campanha dependerá de aprovação humana.
- Vendas, cliques e comissões somente serão exibidos quando importados de fontes verificáveis ou registrados manualmente.
- A prévia pública não é ambiente de produção.

## Segurança

- Nunca versione `.env`, tokens, senhas ou chaves privadas.
- Use somente `.env.example` para documentar nomes de variáveis.
- Segredos de provedores deverão ser criptografados no backend com chave externa ao banco e ao repositório.
