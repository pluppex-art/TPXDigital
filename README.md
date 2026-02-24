# TPX Digital - Landing Page

Landing page de alta conversão para a agência TPX Digital, especializada em marketing jurídico.

## Tecnologias
- React 19
- Vite
- Tailwind CSS 4
- Lucide React (Ícones)
- Motion (Animações)

## Como publicar no Vercel via GitHub

1. **Crie um repositório no GitHub** e envie este código para lá.
2. **Acesse o [Vercel](https://vercel.com/)** e faça login com sua conta do GitHub.
3. **Importe o repositório**:
   - Clique em "Add New" -> "Project".
   - Selecione o repositório da TPX Digital.
4. **Configurações de Build**:
   - O Vercel detectará automaticamente que é um projeto **Vite**.
   - O comando de build será `npm run build`.
   - O diretório de saída será `dist`.
5. **Variáveis de Ambiente**:
   - Se você for usar alguma integração com a API do Gemini no futuro, adicione a chave `GEMINI_API_KEY` nas configurações de "Environment Variables" do projeto no Vercel.
6. **Deploy**:
   - Clique em "Deploy". Em poucos segundos, seu site estará no ar!

## Estrutura do Projeto
- `src/App.tsx`: Contém todo o código da landing page.
- `src/index.css`: Configurações de tema e fontes.
- `vercel.json`: Configuração para garantir que as rotas funcionem corretamente no Vercel.
