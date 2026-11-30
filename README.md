# Portfólio pessoal

Site estático em português, desenvolvido com HTML, CSS e JavaScript puro. Não precisa de servidor, biblioteca ou instalação.

## Como abrir
1. Extraia o ZIP.
2. Abra a pasta no VS Code, se quiser editar.
3. Abra `index.html` no navegador. A extensão Live Server é opcional.

## Como personalizar
- `index.html`: troque todas as ocorrências de `Seu Nome`, ajuste a apresentação e as habilidades. O projeto 2JG Garage está descrito como em desenvolvimento; a Landing Page é um modelo. As capas dos projetos são ilustrações em CSS, não capturas reais.
- `style.css`: altere as variáveis no início do arquivo, especialmente `--accent`, `--accent-strong` e `--bg`, para mudar a identidade visual dos dois temas.
- `script.js`: preencha `contato` com seu e-mail, GitHub e LinkedIn. Os links aparecem automaticamente quando configurados. O site não possui formulário de envio nem backend.
- Para adicionar links aos projetos, insira, dentro de `.project-info`, um elemento como `<a class="button secondary" href="https://github.com/usuario/repositorio" target="_blank" rel="noopener noreferrer">Ver código ↗</a>` e substitua a URL pela real.

## Publicação no GitHub Pages
Envie `index.html`, `style.css` e `script.js` para a raiz de um repositório. Em Settings > Pages, configure a publicação a partir da branch principal e da pasta raiz, quando disponível. Confira a página publicada e seus links.
