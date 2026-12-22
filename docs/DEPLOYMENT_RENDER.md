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

## 4. Variável necessária para o cofre de credenciais

Antes de salvar tokens de redes sociais, configure no serviço **ofertas-toquio-api** a variável secreta:

- `INTEGRATION_ENCRYPTION_KEY`: chave de 32 bytes em Base64.

Gere uma chave localmente com Node.js:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copie o resultado diretamente para **Render → ofertas-toquio-api → Environment → Add Environment Variable**. Não envie a chave pelo chat, não a coloque no GitHub e não a compartilhe. Mantenha a mesma chave em todos os deploys: trocar ou perder a chave impede a leitura dos tokens já criptografados.

O teste automático de conexão desta versão atende Meta Graph API e TikTok. Outros provedores precisam de conectores próprios e não devem ser marcados como conectados sem validação.

## 5. Funcionalidades operacionais implementadas

- Login administrativo, sessão segura e autorização das rotas.
- Produtos, status e vínculo com plataformas afiliadas habilitadas.
- Campanhas e decisões de aprovação/rejeição com histórico.
- Cadastro de contas sociais e controle de ativação condicionado à conexão validada.
- Cofre de credenciais cifradas e teste real para Meta Graph API e TikTok.
- Registro manual de vendas, identificação externa única e conciliação de comissão.
- Relatórios com filtro por período e exportação CSV.
- Histórico das últimas 250 atividades administrativas.
- Preferências gerais persistidas no PostgreSQL.

A publicação em redes sociais continua manual e depende das permissões e credenciais oficiais. O registro manual de vendas não equivale à importação automática de pedidos de marketplaces. Não há dados comerciais inventados.

## 6. Atenção ao período gratuito

O PostgreSQL gratuito do Render expira após 30 dias. Depois disso, o banco fica inacessível; há mais 14 dias para fazer upgrade antes da exclusão. Exporte os dados ou escolha um plano pago antes do vencimento. O serviço web gratuito também pode dormir após 15 minutos sem tráfego e demora cerca de um minuto para acordar.

Não use o ambiente gratuito como produção nem armazene dados importantes sem cópia de segurança.
