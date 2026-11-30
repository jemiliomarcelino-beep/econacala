# EcoNacala

Website de sensibilização ambiental focado em Nacala, desenvolvido com HTML, CSS e JavaScript puro.

## Estrutura
- `index.html` — página inicial
- `denuncias.html` — formulário de denúncia ambiental
- `doacoes.html` — manifestação de intenção de doar
- `atividades.html` — actividades comunitárias e inscrição de voluntários
- `dicas.html` — dicas práticas e compromissos ambientais
- `impacto.html` — consequências da poluição e degradação ambiental
- `sobre.html` — missão, visão e valores
- `contacto.html` — formulário de contacto
- `css/style.css` — estilos responsivos
- `js/script.js` — menu, formulários e interacções

## Como executar
1. Extrai a pasta `EcoNacala`.
2. Abre `index.html` no navegador (Chrome, Edge ou Firefox).
3. Navega pelo menu para testar as páginas e os formulários.

## Publicar no GitHub Pages
1. Cria um repositório no GitHub, por exemplo `econacala`.
2. Envia todos os ficheiros e pastas mantendo a estrutura.
3. Em **Settings → Pages**, escolhe a branch `main` e a pasta `/ (root)`.
4. Guarda e aguarda a publicação. O endereço ficará disponível na secção Pages do repositório.

## Importante — estado do protótipo
- Os formulários usam `localStorage`: os dados ficam apenas no navegador e dispositivo em que foram submetidos.
- Não existe ainda base de dados, envio de emails, painel administrativo nem integração com pagamentos.
- Antes de usar publicamente, liga os formulários a um backend seguro (por exemplo, Supabase) e define quem recebe e trata as denúncias.
- Não recolhas dados sensíveis desnecessários. Para situações urgentes ou perigosas, contacta directamente as autoridades competentes.
