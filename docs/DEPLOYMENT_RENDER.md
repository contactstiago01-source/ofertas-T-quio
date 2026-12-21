# Implantação de teste na Discloud

O projeto usa três partes: painel web (GitHub Pages), API Node.js (Discloud) e banco PostgreSQL (Discloud). O painel estático não executa o backend nem guarda os dados.

## 1. Variáveis privadas da aplicação

No painel Discloud, abra a aplicação `ofertas-toquio-aappi` e cadastre estas variáveis em **Variáveis**:

| Nome | Valor |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `8080` |
| `DATABASE_URL` | URL completa de conexão privada do PostgreSQL |
| `FRONTEND_ORIGIN` | `https://contactstiago01-source.github.io` |
| `ADMIN_EMAIL` | Seu e-mail administrativo (temporário no primeiro início) |
| `ADMIN_PASSWORD` | Senha forte com pelo menos 14 caracteres (temporária no primeiro início) |

Não envie a senha do banco nem a senha administrativa ao GitHub ou ao chat. Insira-as somente nos campos privados da Discloud. Se uma senha já foi compartilhada, troque-a antes de usar.

## 2. Enviar e iniciar a aplicação

1. Confirme que o serviço PostgreSQL está ativo.
2. No serviço da API, confirme o subdomínio `ofertas-toquio-aappi`.
3. Envie o ZIP do projeto com `discloud.config` na raiz, ou use o método de deploy disponível no painel.
4. O arquivo `discloud.config` instala dependências, gera o Prisma Client e compila o backend.
5. No início, o comando de inicialização aplica as migrations no banco e cria o primeiro administrador se as duas variáveis temporárias de administrador estiverem definidas.
6. Acompanhe os logs. O servidor precisa iniciar na porta `8080`.

Depois que o primeiro início terminar e o administrador tiver sido criado, remova `ADMIN_PASSWORD` e `ADMIN_EMAIL` das variáveis da aplicação e reinicie/reconstrua o serviço. A conta criada permanece no banco.

## 3. Testar API e banco

- API: https://ofertas-toquio-aappi.discloud.app/health — esperado: `{"status":"ok","service":"ofertas-toquio-api"}`.
- Banco: https://ofertas-toquio-aappi.discloud.app/ready — esperado: `{"status":"ready","database":"connected"}`.

Se `/health` funcionar e `/ready` retornar erro 503, a API iniciou, mas não conseguiu conectar ao PostgreSQL. Confira a URL privada, host, usuário, senha, nome do banco e acesso de rede privada no painel.

## 4. Abrir o painel

O workflow de GitHub Pages compila o frontend com a URL pública da API. Após a execução de publicação concluir, acesse:

https://contactstiago01-source.github.io/ofertas-T-quio/

Entre com o e-mail e a senha administrativa criados no primeiro início. Cadastre um produto, altere o status para **Aprovado**, crie uma campanha e teste aprovar/rejeitar. Atualize a página para confirmar que os dados persistem no PostgreSQL.

## 5. Limites desta etapa

Esta é uma homologação inicial, não produção. A publicação automática em Instagram, TikTok e Facebook permanece desativada. Marketplaces, redes sociais e APIs externas ainda não estão conectados. Vendas/comissões, relatórios e módulos de integração ainda não estão completos.

Antes de produção: backup e teste de restauração, monitoramento, revisão de segurança, política de retenção e validação das integrações oficiais.
