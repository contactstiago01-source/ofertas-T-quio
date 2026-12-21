# Implantação de teste no Render

Este projeto precisa de três recursos para funcionar com dados persistentes: painel web, API e PostgreSQL. O GitHub Pages publica somente os arquivos do frontend; ele não executa o backend nem hospeda o banco.

## Criar os três recursos

1. Entre no [Render Dashboard](https://dashboard.render.com/).
2. Abra **Blueprints** e escolha **New Blueprint Instance**.
3. Conecte o repositório \`contactstiago01-source/ofertas-T-quio\`.
4. Selecione a branch \`desenvolvimento-ofertas-T-quio\`.
5. O Render lerá o arquivo \`render.yaml\` e mostrará os recursos:
   - \`ofertas-toquio-db\` — PostgreSQL;
   - \`ofertas-toquio-api\` — API Fastify;
   - \`ofertas-toquio-painel\` — painel React.
6. Confira os nomes e variáveis e escolha **Apply** para iniciar a criação.

O Blueprint usa o plano gratuito para permitir o primeiro teste. **Atenção:** o PostgreSQL gratuito do Render expira após 30 dias. Não use esse banco para guardar dados importantes ou operar continuamente. Antes disso, faça upgrade para um banco pago ou exporte os dados e migre para uma instância persistente. Serviços web gratuitos também podem dormir após período sem uso e demorar para responder na primeira chamada.

## Criar o primeiro administrador

Depois que a API terminar o deploy:

1. No Render, abra o serviço \`ofertas-toquio-api\`.
2. Entre em **Shell**.
3. Execute o comando abaixo, substituindo os dois valores. Use uma senha forte com pelo menos 14 caracteres:

\`\`\`bash
cd backend
ADMIN_EMAIL="seu-email" ADMIN_PASSWORD="SUA-SENHA-FORTE" npm run admin:create
\`\`\`

Não envie a senha pelo GitHub, não a coloque em arquivos do projeto e não a compartilhe no chat. O comando cria o primeiro administrador e não substitui uma conta já existente.

## Teste de funcionamento

- API: abra \`https://ofertas-toquio-api.onrender.com/health\`. Deve retornar status \`ok\`.
- Banco: abra \`https://ofertas-toquio-api.onrender.com/ready\`. Deve retornar \`ready\` e \`database: connected\`.
- Painel: abra \`https://ofertas-toquio-painel.onrender.com\` e entre com o administrador criado.
- Cadastre um produto, altere seu status para **Aprovado**, crie uma campanha e teste aprovar/rejeitar.
- Atualize a página e entre novamente para confirmar que os registros continuam no banco.

## Limites desta etapa

- A implantação é uma homologação inicial, não produção.
- A publicação automática em Instagram, TikTok e Facebook permanece desativada.
- Marketplaces e APIs externas ainda não estão conectados.
- Vendas, comissões, relatórios, integrações e atividades ainda não possuem telas operacionais completas.
- Não armazene dados pessoais desnecessários nem credenciais de afiliados nesta etapa.
- Antes de produção: banco pago com backup, domínio próprio, monitoramento, política de retenção, revisão de segurança e teste de restauração.

Documentação oficial: [Render Blueprints](https://render.com/docs/blueprint-spec), [PostgreSQL no Render](https://render.com/docs/databases) e [serviços web](https://render.com/docs/web-services).
