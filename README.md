# Ofertas Tóquio

Plataforma de curadoria e gestão de ofertas de afiliados, com operação supervisionada e aprovação humana obrigatória.

## Endereços de teste

- Painel web: https://contactstiago01-source.github.io/ofertas-T-quio/
- API Discloud: https://ofertas-toquio-aappi.discloud.app
- Verificação da API: `/health`
- Verificação da conexão com PostgreSQL: `/ready`

O painel do GitHub Pages é somente frontend estático. A API Node.js e o PostgreSQL são serviços separados. O painel só funciona com login e dados reais depois que a API e o banco estiverem configurados.

## Estado desta etapa

A branch `desenvolvimento-ofertas-T-quio` contém login administrativo, cadastro/listagem e status de produtos, criação de campanhas e aprovação/rejeição humana. A publicação automática permanece desativada. Os módulos de integrações, plataformas afiliadas, vendas/comissões, relatórios e atividades ainda não estão completos.

## Arquitetura

- Frontend: React 18, TypeScript e Vite.
- API: Node.js 22+, TypeScript, Fastify 5, Zod e Prisma.
- Banco: PostgreSQL.
- Segurança: Argon2id, sessões opacas persistidas por hash, cookie HttpOnly, rate limit, Helmet, CORS allowlist e auditoria.
- Segredos: variáveis privadas do serviço; nunca versionar `.env` ou credenciais.

## Implantação na Discloud

Siga [Implantação de teste na Discloud](docs/DEPLOYMENT_RENDER.md). O arquivo `discloud.config` fica na raiz e executa build, migrations e inicialização da API.

Variáveis privadas necessárias na aplicação Discloud:

| Nome | Valor |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `8080` |
| `DATABASE_URL` | URL privada completa do PostgreSQL |
| `FRONTEND_ORIGIN` | `https://contactstiago01-source.github.io` |
| `INTEGRATION_ENCRYPTION_KEY` | Chave base64 de 32 bytes; necessária quando habilitar armazenamento de credenciais |

Não coloque esses valores em arquivos do repositório. A senha do banco deve ser inserida somente no painel privado da Discloud.

## Primeiro administrador

Após o deploy da API e a aplicação das migrations, execute o script de bootstrap no ambiente da aplicação com `ADMIN_EMAIL` e `ADMIN_PASSWORD` definidos temporariamente. A senha deve ter pelo menos 14 caracteres. O script cria a conta ADMIN e não altera uma conta existente. Remova as variáveis temporárias após a criação.

## Endpoints

- `GET /health`: processo da API.
- `GET /ready`: verifica acesso ao PostgreSQL.
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`.
- `GET/POST /api/products` e `PATCH /api/products/:id/status`.
- `GET/POST /api/campaigns` e `POST /api/campaigns/:id/approval`.

## Limitações e validação

Esta é uma homologação inicial, não produção. Marketplaces, redes sociais e integrações externas ainda não estão conectados; vendas/comissões e relatórios ainda não têm módulos completos. Não existem métricas fictícias nem publicação automática.

Antes de produção: backups e teste de restauração, monitoramento, revisão de segurança, política de retenção e validação de integrações oficiais.
