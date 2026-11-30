# ORVEX Website 4.4.0 — correção definitiva de download e ícones

Site institucional do ORVEX Browser, desenvolvido com React, TypeScript e Vite.

## Requisitos

- Node.js 20 ou superior
- npm
- Conta na Vercel para hospedar o site e executar a API de suporte
- Conta na Resend para enviar os e-mails

## Executar localmente

Para testar a API de suporte localmente, use a CLI da Vercel (o servidor padrão do Vite serve apenas o frontend):

```powershell
npm.cmd install
npm.cmd install --global vercel
vercel dev
```

Abra o endereço local informado pela Vercel.

## Configurar o envio de suporte

O formulário envia os relatos para `/api/support`. O endereço de destino não está no código do frontend nem é enviado ao navegador. A API lê o destino de uma variável privada do servidor.

1. Crie uma conta em Resend e gere uma API Key.
2. Para envio de produção, adicione e verifique um domínio de envio na Resend. O endereço usado em `ORVEX_SUPPORT_FROM` precisa pertencer a esse domínio verificado.
3. Na Vercel, abra o projeto e entre em **Settings → Environment Variables**. Cadastre: 
   - `RESEND_API_KEY`: sua chave privada da Resend.
   - `ORVEX_SUPPORT_TO`: o endereço de destino que receberá os relatos (configure aqui o endereço Gmail informado pelo proprietário).
   - `ORVEX_SUPPORT_FROM`: remetente no domínio verificado, por exemplo `ORVEX Browser <suporte@seudominio.com>`.
4. Salve as variáveis e faça um novo deploy.
5. Teste o formulário no domínio publicado e confirme o recebimento.

**Não** use prefixo `VITE_` nessas variáveis. Não coloque a chave da Resend nem o endereço de destino em arquivos dentro de `src/`, no HTML ou em variáveis públicas. Nunca envie a chave privada ao GitHub.

### Teste local

Copie `.env.example` para `.env.local` e preencha as três variáveis com seus valores. A `.env.local` é ignorada pelo Git. Execute `vercel dev` para testar a função.

A Resend pode permitir testes iniciais com o remetente de teste `onboarding@resend.dev`, sujeitos às restrições da conta. Para produção, use um domínio verificado.

## Gerar versão de produção

```powershell
npm.cmd run build
```

A saída estática será criada em `dist/`. Para que o formulário envie e-mails, publique o projeto em uma plataforma que execute a função de servidor `api/support.ts`; esta versão está preparada para Vercel. Hospedagem estática pura (por exemplo, GitHub Pages) não executa essa API.

## Proteções do formulário

A API valida os campos no servidor, limita o tamanho da mensagem, usa um campo honeypot, aplica um limite básico de tentativas por IP e não revela detalhes internos do provedor ao visitante. O limite em memória é uma proteção básica e pode ser reiniciado entre instâncias serverless.

O campo de e-mail do visitante é opcional e é usado apenas como endereço de resposta (`Reply-To`). O formulário não solicita senha ou dados sensíveis.

## Publicar o instalador do ORVEX Browser

A seção de download verifica automaticamente se o instalador existe no endereço público esperado. Para liberar o botão:

1. Gere e revise o instalador oficial do Windows.
2. Coloque o arquivo com este nome exato em `public/downloads/`:
   `ORVEX Browser-Setup-1.0.0.exe`
3. Faça o build e publique novamente o site.
4. Abra a página de download. Se o arquivo estiver publicado, o botão **Baixar ORVEX Browser** será ativado automaticamente.

O endereço usado pelo site é `/downloads/ORVEX%20Browser-Setup-1.0.0.exe`. Se o instalador ainda não estiver na pasta, o botão permanece desativado para evitar um link quebrado. Confirme a versão, arquitetura e integridade do executável antes de publicá-lo.


## ORVEX 4.0 — identidade visual oficial

A interface utiliza a paleta da marca presente no símbolo orbital: preto espacial (`#070510`), violeta elétrico (`#742CFF`), roxo (`#A855F7`), magenta (`#F044FF`) e ciano (`#38D9FF`). O tema foi aplicado aos componentes principais, navegação, cards, formulários, suporte, FAQ e download.


## ORVEX 4.4 — download em destaque e ícones PNG transparentes

- A chamada para o download aparece logo abaixo do menu principal, antes da apresentação do navegador.
- O menu possui um botão de DOWNLOAD em destaque e a primeira seção também oferece o acesso direto às instruções.
- Os atalhos ilustrativos usam PNGs RGBA com transparência real; os cartões/fundos atrás dos ícones foram removidos.
- Os rótulos das seções usam numeração simples, sem barra (`/`).
- O botão de baixar o instalador só é ativado quando o executável oficial estiver presente em `public/downloads/`.
