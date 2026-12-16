# Rick and Morty Dashboard

**Nome completo:** Karllyson Eduardo Francisco Soares de Paula

**Matrícula:** 01861379

## Aplicação publicada

- https://dashboardrickandmorty.vercel.app

## Descrição e objetivo

O objetivo desta aplicação é consultar personagens e episódios da série Rick and Morty usando dados reais da Rick and Morty API.

A aplicação possui duas telas:

- **Personagens:** listagem com imagem, nome, status, espécie, gênero, origem e localização atual. Também possui busca pelo nome, filtro por status, filtro por gênero e paginação.
- **Episódios:** listagem com nome, código do episódio (exemplo: S01E01), temporada, número do episódio e data de exibição. Também possui busca pelo nome, busca pelo código do episódio e paginação.

Nas duas telas existe tratamento para carregamento, nenhum resultado encontrado e erro de comunicação com a API.

## Tecnologias utilizadas

- React 19
- JavaScript
- HTML
- CSS
- Vite 6
- Fetch API, que já vem no navegador, para fazer as requisições HTTP

Não foi utilizado backend próprio. O frontend consome diretamente a API pública.

## API utilizada

Este projeto utiliza a **Rick and Morty API**.

- Documentação oficial: https://rickandmortyapi.com/documentation
- Site da API: https://rickandmortyapi.com/
- Endpoint de personagens: https://rickandmortyapi.com/api/character
- Endpoint de episódios: https://rickandmortyapi.com/api/episode

**É necessário ter conexão com a internet** para executar a aplicação, porque os personagens e os episódios são consultados na API em tempo de execução. Sem internet, a aplicação abre, mas não consegue carregar os dados.

## Requisitos para executar

Antes de começar, é necessário ter instalado no computador:

- Git, para baixar o código do GitHub;
- Node.js versão 18 ou superior, sendo recomendado o Node.js 20 LTS;
- npm versão 9 ou superior, que normalmente já vem junto com o Node.js;
- Um navegador atual, como Google Chrome, Mozilla Firefox ou Microsoft Edge;
- Conexão com a internet.

As versões disponíveis no ambiente em que este README foi revisado são Node.js **26.8.1** e npm **11.19.0**. Para executar o projeto, são aceitas versões Node.js 18 ou superiores e npm 9 ou superiores.

Sistemas operacionais compatíveis:

- Windows;
- Linux;
- macOS.

Para conferir as versões instaladas, execute no terminal:

```bash
git --version
node --version
npm --version
```

## Como obter o código

Abra o terminal e clone o repositório:

```bash
git clone https://github.com/karllyson-paula/dashboardRickAndMorty.git
```

Depois entre na pasta do projeto:

```bash
cd dashboardRickAndMorty
```

## Como instalar as dependências

Dentro da pasta do projeto, execute:

```bash
npm install
```

Esse comando baixa e instala o React, o Vite e as outras dependências que estão no arquivo `package.json`. Ele cria a pasta `node_modules`, que não é enviada para o GitHub.

## Como executar a aplicação

Depois de instalar as dependências, inicie a aplicação com o comando:

```bash
npm run dev
```

Aguarde a mensagem do Vite no terminal e abra no navegador o endereço:

```text
http://localhost:5173
```

A aplicação ficará disponível localmente na porta **5173**.

Para encerrar a aplicação, volte ao terminal onde ela está rodando e pressione `Ctrl + C`.

## Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` na raiz do repositório.
