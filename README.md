# Página Pessoal (Acadêmica e Profissional)

Site estático minimalista construído com HTML, CSS e JavaScript puro, pronto para publicação no **GitHub Pages**.

## Estrutura de arquivos

- `index.html` — estrutura semântica, barra de navegação com dropdown de idioma (`PT / EN / ES`) e botão de tema, sprite de ícones SVG e inicialização sem flash do tema.
- `style.css` — paleta **Pergaminho & Verde-Sálvia** em variáveis CSS (`:root`), modo claro/escuro automático (`prefers-color-scheme`) e manual (`[data-theme="light"]` / `[data-theme="dark"]`).
- `data.js` — **arquivo único com todo o conteúdo editável** (dados compartilhados + traduções em `pt`, `en` e `es`).
- `app.js` — renderiza as seções a partir de `data.js`, detecta/persiste o idioma selecionado (`localStorage` e `?lang=pt|en|es`), controla o botão de tema e o painel expansível/cópia de BibTeX.
- `logic.js` — sistema de animações de Lógicas de Descrição e Mudança de Crenças: reticulado interativo no topo (com pulsos de inferência, efeito de contração/reparo e axiomas) + símbolos espalhados pelas margens da página, adaptados ao modo claro/escuro e a `prefers-reduced-motion`.
- `favicon.png` / `favicon-32.png` / `apple-touch-icon.png` — ícone minimalista de Aristóteles na paleta do site.
- `.nojekyll` — desativa o processamento Jekyll no GitHub Pages.

## Como personalizar

Edite o arquivo **`data.js`** (fonte principal para `pt`, `en` e `es`). Para garantir **zero salto de layout (`CLS = 0`)** no primeiro carregamento em português, o conteúdo em `pt-BR` também está pré-renderizado em **`index.html`** — quando alterar textos ou publicações em português, lembre-se de atualizar o trecho correspondente em `index.html` também (ou esvazie os containers para deixar o `app.js` renderizar tudo dinamicamente).

1. **Dados compartilhados e links (`profile`):** substitua `name`, `email`, `highlightAuthor` e as URLs de `links`.
   - Para ocultar algum link rápido, basta remover o item ou deixar `url: ""`.
2. **Metadados (`meta`):** atualize `title` e `description` (também vale atualizar as mesmas linhas estáticas em `index.html` para pré-visualizações em redes sociais).
3. **Formação Acadêmica (`education`):** adicione ou edite objetos com `period`, `degree`, `institution`, `badge` (opcional) e `detail`.
4. **Publicações (`publications`):** adicione ou edite itens com `year`, `title`, `authors`, `venue`, `type`, `links` (`PDF`, `DOI`, `Código`, etc.) e `bibtex` (opcional). As publicações são agrupadas automaticamente por ano em ordem decrescente.
5. **Experiência Profissional e Ensino (`experience`):** adicione ou edite objetos com `period`, `role`, `organization`, `badge` (opcional) e `description`.
6. **Rodapé (`footer`):** ajuste `year`, `copyrightName` e `note`.

## Como publicar no GitHub Pages

1. Crie um repositório público no GitHub chamado **`seu-usuario.github.io`** (substituindo `seu-usuario` pelo seu nome de usuário).
2. Envie todos os arquivos desta pasta para a branch `main`.
3. No repositório, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Source: Deploy from a branch**, escolha a branch **`main`** e a pasta **`/ (root)`**, depois salve.
5. Em poucos minutos, a página estará disponível em `https://seu-usuario.github.io/`.

## Visualizar localmente

Você pode abrir `index.html` diretamente no navegador ou subir um servidor local simples:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.
