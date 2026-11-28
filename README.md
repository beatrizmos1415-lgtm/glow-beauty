# GLOW BEAUTY

### A tua beleza, a tua identidade.

Glow Beauty é uma aplicação web dedicada à apresentação e gestão de produtos de maquilhagem e beleza, com uma interface responsiva e uma experiência de utilização simples.

## 1. Tecnologias utilizadas

- React 19.3.1
- Vite 8.4.0
- JavaScript (ES Modules)
- HTML5
- CSS3
- ESLint 10.15.0

## 2. Funcionalidades

### Página inicial
- Apresentação da marca Glow Beauty.
- Navegação entre as diferentes secções.
- Destaque da coleção de produtos.

### Catálogo de produtos
- Consulta dos produtos disponíveis.
- Apresentação de nome, marca, categoria e preço.
- Organização dos produtos por categorias.

### Gestão de produtos
- Adicionar novos produtos.
- Editar produtos existentes.
- Eliminar produtos.
- Pesquisar produtos por nome ou marca.
- Definir preços e moedas.
- Adicionar descrições e imagens através de URL.
- Validação dos campos obrigatórios.

### Sobre nós
- Secção dedicada à apresentação da marca.

## 3. Integração com API

A aplicação utiliza a Makeup API para obter informações sobre produtos de maquilhagem.

Endpoint:

https://makeup-api.herokuapp.com/api/v1/products.json

A aplicação também utiliza o armazenamento local do navegador (localStorage) para recuperar os dados de produtos guardados localmente.

## 4. Instalação

Requisitos:
- Node.js
- npm

Clonar ou descarregar o projeto e abrir a pasta no terminal.

Instalar as dependências:

```bash
npm install
```

## 5. Executar a aplicação

Iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite disponibiliza o endereço local apresentado no terminal.

## 6. Compilação

Gerar a versão de produção:

```bash
npm run build
```

Pré-visualizar a versão compilada:

```bash
npm run preview
```

## 7. Verificação do código

Executar o ESLint:

```bash
npm run lint
```

## 8. Estrutura do projeto

- `src/` — código-fonte da aplicação.
- `src/App.jsx` — componentes e lógica principal.
- `src/App.css` — estilos gerais.
- `src/Admin.css` — estilos da gestão de produtos.
- `index.html` — documento HTML principal.
- `package.json` — dependências e scripts.
- `package-lock.json` — registo das dependências instaladas.

## 9. Responsividade

A interface foi desenvolvida com adaptação a diferentes dimensões de ecrã, incluindo computadores, tablets e dispositivos móveis.

## 10. Estado do projeto

Projeto desenvolvido com React e Vite, com integração de uma API externa e funcionalidades de consulta e gestão de produtos.

---

**GLOW BEAUTY — A tua beleza, a tua identidade.**