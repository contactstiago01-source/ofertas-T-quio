# Ofertas Tóquio — MVP

Plataforma supervisionada para pesquisa, curadoria e gestão de oportunidades de afiliados. Esta versão é uma base de desenvolvimento: **não publica campanhas automaticamente** e ainda não possui autenticação/RBAC.

## Stack
- Frontend: React 18, TypeScript e Vite.
- API: Node.js 20+, Fastify 5, Zod e Prisma 6.
- Banco: PostgreSQL 16.
- Infraestrutura local: Docker Compose.

## Executar no Windows 11
1. Instale Node.js 20 LTS ou superior e Docker Desktop.
2. Abra o PowerShell na pasta raiz do projeto.
3. Copie o exemplo: `Copy-Item .env.example .env`.
4. Inicie o banco: `docker compose up -d db`.
5. No backend: `cd backend`, `npm install`, `npm run prisma:validate`, `npm run prisma:generate`, `npm run prisma:migrate -- --name init`, `npm run dev`.
6. Em outro PowerShell: `cd frontend`, `npm install`, `npm run dev`.
7. Acesse `http://localhost:5173`. API: `http://localhost:3333`; saúde: `http://localhost:3333/health`.

## Estrutura
- `frontend/`: aplicação web.
- `backend/`: API Fastify.
- `prisma/schema.prisma`: modelo de dados.
- `assets/`: identidade visual.
- `docs/`: roadmap e identidade da marca.

## Endpoints
- `GET /health`: saúde da API e conexão com banco.
- `GET /api/products`: lista produtos persistidos.
- `POST /api/products`: cadastra produto validado.
- `GET /api/campaigns`: lista campanhas.
- `POST /api/campaigns/:id/approval`: registra decisão humana.

## Segurança e limites
- Nunca versione `.env`, tokens, senhas ou chaves privadas. O `.gitignore` exclui arquivos de ambiente e mantém apenas `.env.example`.
- A autenticação, autorização por perfil, rate limiting e auditoria reforçada ainda precisam ser implementados antes de uso público.
- Integrações com marketplaces e redes sociais dependem de credenciais, aprovação e APIs oficiais. Não há scraping nem publicação automática.
- Métricas e comissões não devem ser tratadas como reais sem integração com fontes oficiais.
