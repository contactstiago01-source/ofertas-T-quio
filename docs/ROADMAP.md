# Roadmap

## Fase 1 — Fundação segura
- [x] Modelo de usuários, papéis, sessões e auditoria.
- [x] Login/logout com Argon2id e token de sessão armazenado somente como hash.
- [x] Proteção ADMIN nas rotas atuais.
- [x] Rate limit, Helmet, CORS allowlist e configuração validada.
- [x] Módulo AES-256-GCM e teste unitário.
- [x] Migration inicial versionada.
- [ ] Executar migration e testes integrados com PostgreSQL.
- [ ] Integrar login no frontend e testar fluxo completo.
- [ ] Revisar CSRF, backup/restore e hospedagem segura.

## Fase 2 — Produtos e curadoria
CRUD, imagens, preços, comissões, disponibilidade, histórico, filtros, transições autorizadas, score explicável e importação CSV.

## Fase 3 — Campanhas
CRUD, criativos, versões, preview, workflow de aprovação e bloqueio absoluto de publicação sem autorização humana.

## Fase 4 — Integrações oficiais
Cofre de credenciais, rotação, mascaramento, conectores oficiais e testes reais. Estado conectado só após homologação.

## Fase 5 — Vendas e relatórios
Importação manual/CSV, reconciliação, métricas verificáveis e separação entre comissão prevista, pendente e confirmada.

## Fase 6 — Homologação
Testes E2E, acessibilidade, observabilidade, backup/restauração, revisão de segurança e documentação operacional.

## Regras
Sem anúncios pagos no piloto; sem scraping contrário aos termos; sem segredos em código/logs; sem publicação automática; sem dados fictícios; sem alteração de main/produção sem autorização.
