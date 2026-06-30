# GeekUp - Portal de Eventos Geek

Site estático desenvolvido para divulgação de evento geek, com páginas de atrações, cronograma e pré-cadastro.

## Estrutura de arquivos

- `index.html` - Página inicial com banner, descrição, contador de inscritos e navegação.
- `atracoes.html` - Página com 6 atrações, imagens, descrições e botão para mostrar informações adicionais.
- `cronograma.html` - Página com horários, nomes de atividades e locais.
- `cadastro.html` - Página de pré-cadastro com formulário HTML validado.
- `css/style.css` - Estilos do site, incluindo tema claro/escuro, grid e flexbox.
- `js/script.js` - Interatividade de tema, contador, toggle de informações e validação de formulário.

## Funcionalidades

- Tema claro e tema escuro dinâmico.
- Contador de inscritos atualizado ao clicar no botão "Participar".
- Mostra/oculta informações adicionais em cada card de atração.
- Validação de campos obrigatórios no formulário de pré-cadastro.
- Mensagem de sucesso exibida após envio do formulário.

## Como usar

1. Abra o `index.html` no navegador.
2. Navegue entre as páginas pelo menu.
3. Clique em "Participar" para aumentar o contador fictício de inscritos.
4. Acesse "Atrações" e clique em "Ver mais" para ver informações extras.
5. Preencha o formulário em "Pré-Cadastro" e envie.

## Observações

- O site é uma versão estática e não envia dados a um servidor.
- O tema é salvo localmente no navegador usando `localStorage`.
