# NSE4 Quiz

Projeto React + Vite para um quiz de NSE4 FortiGate.

## Como usar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Rode em desenvolvimento:
   ```bash
   npm run dev
   ```
3. Gere a versão de produção:
   ```bash
   npm run build
   ```

## Publicar na web

### Melhor opção: Vercel

1. Crie um repositório no GitHub com este projeto.
2. No Vercel, conecte o repositório.
3. Configure o build:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Pronto — o site será publicado automaticamente.

### GitHub Pages

1. Crie um repositório GitHub e dê push no código.
2. Execute:
   ```bash
   npm run deploy
   ```
3. O site ficará disponível em `https://<seu-usuario>.github.io/<nome-do-repositorio>/`

### Netlify

1. Conecte o repositório no Netlify.
2. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Clique em deploy.

## Observações

- O `vite.config.js` já está configurado com `base: './'` para garantir que a aplicação funcione em hospedagens estáticas.
- A pasta `dist/` contém o site pronto para ser publicado.
