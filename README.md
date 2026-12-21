# Ofertas Tóquio

Plataforma de curadoria e gestão de ofertas de afiliados, com operação supervisionada e aprovação humana obrigatória.

## Estado atual
A branch `desenvolvimento-ofertas-T-quio` contém o painel operacional ligado à API: login administrativo, cadastro/listagem e fluxo de status de produtos, criação de campanhas e aprovação/rejeição humana. GitHub Pages continua sendo apenas uma publicação estática e não armazena dados. Para operar com banco real, use o Blueprint Render descrito em [Implantação de teste](docs/DEPLOYMENT_RENDER.md).

## Arquitetura
- Frontend: React 18, TypeScript e Vite.
- API: Node.js 22+, TypeScript, Fastify 5, Zod e Prisma.
- Banco: PostgreSQL 16.
- Segurança: Argon2id, sessões opacas persistidas por hash, cookie HttpOnly, rate limit, Helmet, CORS allowlist e auditoria.
- Segredos: módulo AES-256-GCM preparado; endpoints de gestão de credenciais ainda não habilitados.
- Ambiente local: Docker Compose.

## Windows 11
1. Instale Node.js 22+, Docker Desktop e Git.
2. Clone o repositório; na raiz, copie `.env.example` para `.env`.
3. Execute `docker compose up -d db`.
4. Na pasta `backend`: `npm install`, `npm run prisma:generate`, `npm run prisma:deploy`, `npm run build`, `npm run dev`.
5. Em outro terminal, na pasta `frontend`: `npm install`, `npm run dev`.
6. Acesse `http://localhost:5173`; API em `http://localhost:3333`.

## Primeiro administrador
Após aplicar a migration, no PowerShell dentro de `backend`:
```powershell
$env:ADMIN_EMAIL = "seu-email"
$secure = Read-Host "Senha forte (mínimo 14 caracteres)" -AsSecureString
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $secure).Password
npm run admin:create
Remove-Item Env:ADMIN_PASSWORD
Remove-Item Env:ADMIN_EMAIL
```
Não existe senha padrão. O comando não altera contas existentes. Nunca versione `.env`.

## Endpoints nesta etapa
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
- `GET/POST /api/products` (ADMIN).
- `GET /api/campaigns` e `POST /api/campaigns/:id/approval` (ADMIN).
- `GET /health`; `GET /ready` (verifica PostgreSQL).

## Validação
Em `backend`: `npm run prisma:validate`, `npm run prisma:generate`, `npm run typecheck`, `npm test`, `npm run build`.
Em `frontend`: `npm install`, `npm run build`.
O workflow CI executa essas verificações. Nenhuma integração externa é considerada funcional sem teste real.

## Limitações atuais
- A API não deve ser exposta publicamente antes de HTTPS, gestão de segredos, backup/restauração, monitoramento e revisão de segurança.
- Os papéis existem no schema, mas somente ADMIN tem rotas habilitadas nesta fase.
- AES-256-GCM e teste unitário existem; endpoints para gerenciar credenciais não.
- Marketplaces e redes sociais dependem de documentação oficial, autorização, credenciais e homologação.
- Sem publicação automática e sem métricas fictícias.
- A migration é a primeira migration versionada; aplique em banco vazio de desenvolvimento/homologação. Se houver banco pré-existente, faça backup e reconciliação antes de migrar.

Documentação: [Arquitetura](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md) · [Marca](docs/BRAND.md)
