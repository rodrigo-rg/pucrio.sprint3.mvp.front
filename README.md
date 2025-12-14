# Frontend do MVP Musculação_App

Este é o frontend do MVP do aplicativo Musculação_App, desenvolvido para auxiliar no acompanhamento de treinos de musculação.

O projeto foi criado utilizando HTML, CSS e JavaScript.

## Funcionalidades

- Visualização, inclusão, atualização e exclusão de anotações de exercícios realizados.
- Em cada anotação registrada, é possível adicionar o nome do exercício, a data em que foi realizado, o número da série, a quantidade de repetições e o peso utilizado. Além de incluir um comentário opcional.

## Arquitetura da aplicação

![Diagrama da Arquitetura](img/diagrama.png)

## Uso de API externa

Conforme pode ser visto no diagrama de arquitetura da aplicação, o frontend realiza consultas à API externa *chucknorris.io*, que é uma API pública gratuita baseada em JSON que retorna frases conhecidas como "Chuch Norris facts", que são frases bem humoradas relacionadas ao personagem famoso Chuch Norris. Basicamente, o front-end faz uma requisição GET à URL https://api.chucknorris.io/jokes/random que por sua vez retorna uma frase em um JSON. Esta frase é mostrada no final da página para o usuário, que tem a opção de clicar no "reload" e visualizar novas frases.

## Estrutura do Projeto

- `index.html`: Página do aplicativo, que é um SPA (Single Page Application).
- `styles.css`: Arquivo de estilos CSS.
- `scripts.js`: JavaScript responsável pela lógica do app.
- `img/`: Pasta contendo imagens e outros recursos estáticos.

## Requisitos

- Navegador web moderno (Chrome, Firefox, Edge, etc.).
- Não é necessário instalar dependências ou servidores adicionais.

## Como executar

Basta fazer o download do projeto e abrir o arquivo index.html no seu browser.

## Como executar através do Docker

Certifique-se de ter o Docker instalado e em execução em sua máquina.

No terminal, navegue até o diretório que contém o Dockerfile e os arquivos da aplicação. Execute como administrador o seguinte comando para construir a imagem Docker:

```
$ docker build -t front .
```

Uma vez criada a imagem, para executar o container basta executar, como administrador, seguinte o comando:

```
$ docker run -d -p 8080:80 front
```

Uma vez executado o container, basta abrir o endereço http://localhost:8080/#/ no navegador.