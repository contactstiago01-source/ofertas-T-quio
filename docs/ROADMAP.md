# Roadmap de implantação

## Fase 1 — Fundação
- [x] Estrutura monorepo, dashboard, API Fastify e schema Prisma.
- [x] PostgreSQL via Docker Compose.
- [x] Persistência de produtos e registro de aprovação na API (requer banco e migração).
- [ ] Autenticação real e RBAC.
- [ ] Migração inicial executada e validada em ambiente local.

## Fase 2 — Inteligência de produtos
- Conectores oficiais e importação CSV.
- Normalização de preço, comissão, disponibilidade e reputação.
- Score explicável e revisão humana.

## Fase 3 — Campanhas e aprovação
- Geração assistida de conteúdo, biblioteca de criativos e trilha de aprovação.

## Fase 4 — Publicação
- Integrações oficiais, agendamento idempotente e logs.
- Publicação sempre bloqueada até aprovação humana válida.

## Fase 5 — Métricas
- Importação de relatórios, cliques, vendas e comissões confirmadas.

## Regras
- Sem anúncios pagos no piloto.
- Não realizar scraping que viole termos.
- Não armazenar tokens em código ou logs.
- Separar comissões estimadas de confirmadas.
