# Arquitetura-alvo — Ofertas Tóquio

**Status:** arquitetura aprovada para implementação na branch `desenvolvimento-ofertas-T-quio`.
**Produção:** não autorizada; a branch `main` não será alterada nesta etapa.

## 1. Objetivo

Construir uma plataforma de curadoria e gestão de ofertas de afiliados, com dados persistentes, segurança por padrão, rastreabilidade e aprovação humana obrigatória. A interface pública de prévia nunca será usada para operações administrativas.

## 2. Arquitetura lógica

- **Web:** React + TypeScript + Vite. Interface responsiva, acessível e em português.
- **API:** Node.js LTS + TypeScript + Fastify. Toda regra de negócio e autorização no servidor.
- **Persistência:** PostgreSQL + Prisma; migrations versionadas e dados relacionais.
- **Contratos:** Zod na validação de entrada e saída; DTOs explícitos; erros padronizados.
- **Operação:** Docker Compose para desenvolvimento; CI para lint, typecheck, testes, build e validação de migrations.
- **Observabilidade:** logs estruturados sem segredos, trilha de auditoria e health/readiness checks.

## 3. Domínios do produto

1. Identidade e acesso: usuários, papéis, sessões, recuperação e encerramento de sessão.
2. Catálogo: produtos, fontes, plataformas, preços, comissões e histórico de alterações.
3. Curadoria: fila de descoberta, análise, pontuação explicável, aprovação, rejeição e arquivamento.
4. Marketing: campanhas, canais, criativos, versões e aprovações.
5. Publicação: conectores oficiais, agendamento, idempotência e logs; bloqueada até aprovação válida.
6. Resultados: vendas, pedidos, cliques e comissões, distinguindo valores estimados de confirmados.
7. Integrações: provedores, estado da conexão, credenciais cifradas e histórico de sincronização.
8. Administração: configurações, auditoria, relatórios e exportações.

## 4. Segurança obrigatória

- Autenticação antes de qualquer rota administrativa ou de dados.
- RBAC com permissões verificadas no backend; ocultar botão no frontend não é controle de acesso.
- Senhas com hash adaptativo (Argon2id ou bcrypt com fator adequado); nunca armazenar senha reversível.
- Sessões seguras, cookies HttpOnly/Secure/SameSite em produção, rotação e revogação.
- Segredos de integrações cifrados com AES-256-GCM; chave mestra somente em secret manager/variável protegida, nunca no banco ou Git.
- Rate limiting, CORS por allowlist, headers seguros, validação Zod, limites de payload e proteção contra abuso.
- Logs sem tokens, senhas, cookies ou dados pessoais desnecessários.
- Auditoria de ações sensíveis com ator, ação, recurso, data e metadados não secretos.
- Privilégio mínimo e usuário inicial criado por processo seguro de bootstrap, sem senha padrão no repositório.

## 5. Regras comerciais invariáveis

- Produto descoberto não equivale a produto aprovado.
- Campanha não pode ser publicada sem aprovação humana vigente.
- Publicação automática permanece desligada por padrão e não será habilitada nesta fase.
- Nenhuma métrica, venda, clique ou comissão será inventada.
- Comissão estimada e comissão confirmada são conceitos separados.
- Conectores usam APIs oficiais e respeitam termos e limites dos provedores.
- Falha de integração não deve apagar dados previamente importados.

## 6. Ambientes e publicação

- Desenvolvimento local: Docker Compose + arquivo `.env` privado.
- CI: testes e build sem credenciais reais.
- Prévia: apenas frontend estático, com aviso explícito de que não é sistema operacional.
- Homologação: API e banco isolados, autenticação ativa e dados de teste identificados.
- Produção: somente após revisão de segurança, backup/restauração testados, observabilidade, domínio/HTTPS e autorização expressa.

## 7. Critérios de aceite

Cada módulo só será considerado concluído quando tiver migration, validação, autorização, testes automatizados, estados vazios/erro/carregamento, documentação e evidência de execução. Não serão marcadas integrações como conectadas sem chamada real validada.

## 8. Sequência de implementação

1. Fundação segura: configuração validada, autenticação, sessões, RBAC, rate limiting, auditoria e migrations.
2. Catálogo e curadoria: CRUD completo, filtros, histórico e score explicável.
3. Campanhas e aprovações: workflow transacional e bloqueio de publicação.
4. Integrações: cofre de credenciais, conectores oficiais e sincronização controlada.
5. Vendas e relatórios: importação, reconciliação e métricas verificáveis.
6. Qualidade operacional: testes E2E, backup/restore, CI, documentação e homologação.
