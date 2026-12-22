# Ofertas Tóquio

Plataforma de curadoria e gestão de ofertas de afiliados, com operação supervisionada e aprovação humana obrigatória.

## Endereços no Render

- Painel: https://ofertas-toquio-painel.onrender.com
- API: https://ofertas-toquio-api.onrender.com
- Saúde da API: `/health`
- Conexão com PostgreSQL: `/ready`

Os endereços ficam disponíveis após a criação do Blueprint no Render.

## Arquitetura

- Frontend: React 18, TypeScript e Vite.
- API: Node.js 22+, TypeScript, Fastify 5, Zod e Prisma.
- Banco: PostgreSQL gerenciado pelo Render.
- Segurança: Argon2id, sessões opacas persistidas por hash, cookie HttpOnly, rate limit, Helmet, CORS allowlist e auditoria.
- Segredos: variáveis privadas do Render; nunca versionar `.env` ou credenciais.

## Implantação

Siga [Implantação do Ofertas Tóquio no Render](docs/DEPLOYMENT_RENDER.md). O arquivo `render.yaml` cria o PostgreSQL, a API e o painel estático, além de configurar a conexão privada entre API e banco.

A implantação usa a branch `desenvolvimento-ofertas-T-quio`. A branch `main` permanece preservada.

## Primeiro administrador

Configure `ADMIN_EMAIL` e `ADMIN_PASSWORD` como variáveis secretas no serviço da API durante o primeiro deploy. A senha deve ter pelo menos 14 caracteres. O script cria a conta ADMIN e não altera uma conta existente. Remova as duas variáveis após confirmar a criação.

## Endpoints

- `GET /health`: processo da API.
- `GET /ready`: verifica acesso ao PostgreSQL.
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
- `GET/POST /api/products` e `PATCH /api/products/:id/status`.
- `GET/POST /api/campaigns` e `POST /api/campaigns/:id/approval`.
- `GET /api/approvals`: histórico de decisões.
- `GET/POST /api/social-accounts` e `PATCH /api/social-accounts/:id`.
- `GET/POST /api/integrations` e `POST /api/integrations/:id/test`.
- `GET/POST /api/sales`, `PATCH /api/sales/:id/confirm` e `DELETE /api/sales/:id`.
- `GET /api/reports`: indicadores e consolidação de comissões.
- `GET /api/audit-logs`: trilha administrativa.
- `GET/PUT /api/settings`: preferências do sistema.

## Estado e limites

A homologação inclui login, catálogo, campanhas, histórico de aprovações, cadastro de contas sociais, cofre de credenciais com teste para Meta Graph API e TikTok, vendas manuais, conciliação, relatórios, auditoria e configurações. A publicação automática permanece desativada. A importação automática de vendas e integrações de marketplaces ainda exigem conectores específicos.

O plano gratuito é apenas para teste: o PostgreSQL expira após 30 dias e o serviço web pode dormir após 15 minutos sem tráfego. Faça upgrade ou exporte os dados antes do vencimento.
