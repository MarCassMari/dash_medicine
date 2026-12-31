# Dash Medicine

Base de uma aplicação para clínicas, com autenticação, cadastro de clínica e uma prévia de orientação com IA no dashboard.

## Estado da funcionalidade de IA

A aba **Orientação com IA** é apenas um protótipo. Não há provedor de IA, análise de sintomas, diagnóstico ou prescrição. Use somente exemplos fictícios: o campo não verifica se os dados são reais. Seu conteúdo permanece temporariamente no estado da página, não é enviado nem salvo pela aplicação e é perdido ao recarregar a página. Não utilize dados reais de pacientes.

A futura integração exigirá definir o serviço e avaliar segurança, privacidade e tratamento de dados de saúde. Qualquer orientação gerada deverá ser informativa e não substituir avaliação, diagnóstico ou prescrição de profissional habilitado.

## Executar localmente

1. Instale as dependências com `npm ci`.
2. Configure localmente a variável `DATABASE_URL` para um banco PostgreSQL e as variáveis de configuração do Better Auth, incluindo `BETTER_AUTH_SECRET` e `BETTER_AUTH_URL`. O Drizzle carrega o arquivo de ambiente `.env` na raiz do projeto. Mantenha credenciais nesse arquivo local ignorado pelo Git, nunca neste documento.
3. Após revisar as migrações e fazer backup de qualquer banco existente, aplique-as com `npx drizzle-kit migrate`.
4. Inicie o servidor com `npm run dev` e acesse `http://localhost:3000/authentication`.
5. Cadastre uma conta e uma clínica para acessar o dashboard e a aba de prévia.

## Verificações

- `npm test`: testes de validação de clínica, relações de agendamentos e renderização inicial do dashboard, sem conexão com banco.
- `npm run lint`: análise estática.
- `npx tsc --noEmit`: verificação de tipos.
- `npm run build`: compilação de produção.

O login com Google e os cadastros de médicos, pacientes e agendamentos ainda não estão implementados. A criação de clínica e a autenticação precisam de PostgreSQL configurado para testes completos.
