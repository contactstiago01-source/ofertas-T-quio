# Implantação do Ofertas Tóquio no Render

O arquivo `render.yaml` configura três recursos: API Node.js, painel estático e PostgreSQL. O Blueprint cria os serviços e conecta a API ao banco por uma variável privada. Use a branch `desenvolvimento-ofertas-T-quio`; a branch `main` permanece preservada.

## 1. Criar os serviços pelo Blueprint

1. Entre em https://dashboard.render.com/ e conecte sua conta GitHub.
2. Clique em **New** → **Blueprint**.
3. Selecione o repositório `contactstiago01-source/ofertas-T-quio`.
4. Escolha a branch `desenvolvimento-ofertas-T-quio`.
5. O Render vai ler o arquivo `render.yaml` e mostrar os recursos: `ofertas-toquio-db`, `ofertas-toquio-api` e `ofertas-toquio-painel`.
6. Escolha o plano gratuito para o teste e confirme a criação.

Não crie um banco manualmente antes do Blueprint: o arquivo já declara o PostgreSQL e a conexão privada `DATABASE_URL`.

## 2. Primeiro administrador

Na criação do Blueprint, o serviço da API pode solicitar duas variáveis secretas:
- `ADMIN_EMAIL`: e-mail que será usado para entrar no painel.
- `ADMIN_PASSWORD`: senha forte com pelo menos 14 caracteres.

Cadastre-as somente nos campos privados do Render. O comando de inicialização aplica as migrations e cria a conta ADMIN se ela ainda não existir. Após confirmar nos logs a mensagem de administrador criado (ou já existente), remova `ADMIN_EMAIL` e `ADMIN_PASSWORD` das variáveis do serviço e faça um novo deploy. A conta fica gravada no PostgreSQL.

## 3. Endereços de teste

- API: `https://ofertas-toquio-api.onrender.com/health`
- Banco: `https://ofertas-toquio-api.onrender.com/ready`
- Painel: `https://ofertas-toquio-painel.onrender.com`

O endereço final do painel e da API também aparece no Dashboard do Render. O endpoint `/ready` deve retornar `{"status":"ready","database":"connected"}`.

## 4. O que já funciona nesta etapa

- Login administrativo e sessão segura.
- Cadastro, listagem e alteração de status dos produtos.
- Criação de campanhas vinculadas a produtos aprovados.
- Aprovação/rejeição humana de campanhas.
- Registro de auditoria e verificação de conexão com PostgreSQL.

A publicação automática em redes sociais permanece desativada. Integrações com marketplaces, vendas/comissões, relatórios e outros módulos ainda precisam ser implementados; não são funcionalidades concluídas.

## 5. Atenção ao período gratuito

O PostgreSQL gratuito do Render expira após 30 dias. Depois disso, o banco fica inacessível; há mais 14 dias para fazer upgrade antes da exclusão. Exporte os dados ou escolha um plano pago antes do vencimento. O serviço web gratuito também pode dormir após 15 minutos sem tráfego e demora cerca de um minuto para acordar.

Não use o ambiente gratuito como produção nem armazene dados importantes sem cópia de segurança.
