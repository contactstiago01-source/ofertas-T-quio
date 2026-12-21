# Implantação do Ofertas Tóquio na Discloud

## Arquitetura

- PostgreSQL: banco de dados persistente.
- Backend: API Fastify + Prisma.
- Frontend: painel web separado. O Pages atual é apenas uma prévia estática; a API precisa estar hospedada e acessível para login e operações reais.

## Variáveis privadas da aplicação de API

Cadastre no painel da Discloud, na aplicação que hospedará a API:

- `NODE_ENV=production`
- `PORT=8080` (a Discloud encaminha sites/APIs para a porta 8080)
- `DATABASE_URL=postgresql://USUARIO:SENHA@HOST:PORTA/BASE?schema=public`
- `FRONTEND_ORIGIN=https://contactstiago01-source.github.io`
- `SESSION_TTL_HOURS=12`
- `INTEGRATION_ENCRYPTION_KEY`: chave aleatória de 32 bytes codificada em Base64.

Substitua os valores da URL pelos dados exibidos no serviço PostgreSQL. Se a senha tiver caracteres especiais, faça URL-encode desses caracteres antes de montar a URL. Não use a URL de conexão no frontend, no GitHub ou em mensagens.

## Preparar e implantar a API

1. Registre um subdomínio para a API no painel Discloud (por exemplo, um nome como `ofertas-toquio-api`, se estiver disponível).
2. O serviço de API deve ser do tipo site e escutar na porta 8080.
3. Empacote o conteúdo da pasta `backend/` como raiz do upload, incluindo `package.json`, `src/`, e o arquivo `discloud.config` configurado com o ID do subdomínio reservado.
4. Com as variáveis privadas cadastradas, instale dependências e gere o cliente Prisma:
   `npm install`
   `npm run prisma:generate`
   `npm run build`
5. Antes de iniciar a API pela primeira vez, aplique as migrations:
   `npm run prisma:deploy`
6. Configure o frontend para usar a URL pública da API em `VITE_API_URL` durante o build e publique novamente o painel.

A configuração final de `discloud.config` depende do subdomínio que for efetivamente reservado no painel. Não invente nem use um ID que ainda não esteja registrado.

## Criar o primeiro administrador

Cadastre temporariamente `ADMIN_EMAIL` e `ADMIN_PASSWORD` como variáveis privadas da aplicação. A senha deve ter pelo menos 14 caracteres. Execute uma única vez:

`npm run admin:create`

Depois que o log confirmar a criação, remova `ADMIN_PASSWORD` das variáveis e faça rebuild/restart. Não reutilize essa senha em outros serviços.

## Verificação

- `GET /health`: confirma que o processo da API está respondendo.
- `GET /ready`: confirma também a conexão com PostgreSQL.
- Só considerar o banco conectado quando `/ready` responder `200` com `database: connected`.
- Em seguida, testar login, cadastro de produto e criação de campanha.

## Cookies e CORS

Como o painel GitHub Pages e a API Discloud ficam em domínios diferentes, a API usa cookie `SameSite=None; Secure` em produção e CORS com credenciais para a origem configurada. Mantenha `FRONTEND_ORIGIN` restrita ao domínio exato do painel.

## Segurança

Nunca faça commit de `.env`, `DATABASE_URL`, senha do banco, senha de administrador ou chaves. Use somente as variáveis privadas do painel Discloud.
