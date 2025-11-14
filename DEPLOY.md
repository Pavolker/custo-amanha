# Deploy - Custo do Amanhã

## Deploy no Netlify

### Opção 1: Deploy direto do GitHub
1. Acesse [Netlify](https://www.netlify.com/)
2. Clique em "New site from Git"
3. Conecte com seu GitHub (Pavolker)
4. Selecione o repositório `custo-amanha`
5. Configure as variáveis de ambiente:
   - `GEMINI_API_KEY`: Sua chave de API do Gemini
6. Clique em "Deploy site"

### Opção 2: Deploy manual
```bash
# Build local
npm run build

# Deploy via Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Configurações do Netlify
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18+

### Variáveis de Ambiente
Configure no painel do Netlify:
- `GEMINI_API_KEY`: Chave da API do Gemini (obrigatória)

### Arquivos de Configuração
- `netlify.toml`: Configurações de build e redirects
- `_redirects`: SPA routing configuration
- `.env.production.example`: Exemplo de variáveis para produção

### URL do Deploy
O site será disponibilizado em: `https://[seu-nome].netlify.app`

### Customização
- Domínio customizado pode ser configurado no painel do Netlify
- SSL automático incluído
- CDN global para performance