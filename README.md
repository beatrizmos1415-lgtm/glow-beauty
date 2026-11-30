# GLOW BEAUTY

### Catálogo de Maquilhagem

Projeto individual desenvolvido no âmbito da unidade curricular **Desenvolvimento de Aplicações Multimédia**, utilizando React e Vite.

## 1. Objetivo do projeto

A Glow Beauty é uma aplicação web dedicada à apresentação e gestão de produtos de maquilhagem.

O objetivo é proporcionar uma experiência de navegação simples e intuitiva, permitindo consultar produtos, pesquisar marcas, explorar categorias e gerir os registos do catálogo.

## 2. Funcionalidades

### Loja

- Página inicial com apresentação da marca.
- Catálogo de produtos de maquilhagem.
- Pesquisa por nome ou marca.
- Filtragem por categorias: Rosto, Olhos e Lábios.
- Visualização de imagens, preços e descrições.
- Consulta de detalhes dos produtos.
- Sistema de favoritos com contador.

### Gestão de produtos

- Adicionar novos produtos.
- Consultar produtos registados.
- Editar produtos existentes.
- Eliminar produtos com confirmação.
- Pesquisa de produtos por nome ou marca.
- Validação dos campos obrigatórios.
- Introdução opcional de imagens através de URL.

### Persistência

Os produtos são guardados no armazenamento local do navegador através de `localStorage`.

As alterações efetuadas ao catálogo permanecem disponíveis depois de atualizar a página, no mesmo navegador e dispositivo.

## 3. Tecnologias utilizadas

- **React:** desenvolvimento da interface e dos componentes.
- **Vite:** ambiente de desenvolvimento e compilação.
- **JavaScript:** lógica e interatividade.
- **JSX:** estrutura dos componentes.
- **CSS:** estilização e adaptação a diferentes ecrãs.
- **Fetch API:** comunicação com uma API externa.
- **localStorage:** armazenamento persistente dos produtos.
- **Git e GitHub:** controlo de versões e disponibilização do código.

## 4. API externa utilizada

**Makeup API**

Endpoint:

https://makeup-api.herokuapp.com/api/v1/products.json

A aplicação utiliza esta API para obter informações sobre produtos de maquilhagem.

São consultados os seguintes tipos:

- Blush
- Foundation
- Lipstick
- Mascara
- Eyeshadow

Os dados recebidos são adaptados à estrutura utilizada pela aplicação.

A interface contempla estados de carregamento, ausência de resultados e erros de comunicação.

## 5. Organização da aplicação

Os principais componentes implementados são:

- `App`: componente principal e gestão do estado global.
- `Header`: cabeçalho e navegação.
- `Hero`: apresentação principal.
- `CategoryFilters`: filtros de categorias.
- `ProductCard`: apresentação individual dos produtos.
- `ProductPhoto`: apresentação das imagens.
- `AdminView`: formulário e gestão do catálogo.

Os estilos da aplicação são definidos através de ficheiros CSS.


## 6. Protótipo das principais vistas

### Vista 1 — Loja

```text
+------------------------------------------------+
| GLOW BEAUTY       Navegação          Favoritos |
+------------------------------------------------+
|                                                |
| Apresentação da marca       Imagem principal   |
| Descobrir coleção                              |
|                                                |
+------------------------------------------------+
|              Catálogo de produtos              |
|                                                |
| Pesquisa        Todos | Rosto | Olhos | Lábios |
|                                                |
|  Produto 1       Produto 2       Produto 3     |
|  Imagem          Imagem          Imagem        |
|  Preço           Preço           Preço         |
|  Detalhes        Detalhes        Detalhes      |
|                                                |
+------------------------------------------------+
|                   Sobre nós                    |
+------------------------------------------------+
|                     Rodapé                     |
+------------------------------------------------+
```

### Vista 2 — Gestão de produtos

```text
+------------------------------------------------+
| GLOW BEAUTY              Menu de navegação     |
+------------------------------------------------+
|              Gestão de produtos                |
+----------------------+-------------------------+
| Adicionar / Editar   | Produtos registados     |
|                      |                         |
| Nome                 | Pesquisa                |
| Marca                |                         |
| Categoria            | Produto 1               |
| Preço                | Editar | Eliminar       |
| Stock                |                         |
| Moeda                | Produto 2               |
| Descrição            | Editar | Eliminar       |
| Imagem               |                         |
|                      | Produto 3               |
| Guardar produto      | Editar | Eliminar       |
+----------------------+-------------------------+
|                     Rodapé                     |
+------------------------------------------------+
```

Em dispositivos móveis, os elementos são apresentados
verticalmente, garantindo uma navegação adaptada a
ecrãs de menor dimensão.


## 7. Decisões de implementação

- Utilização de `useState` para controlar os dados e a interação da interface.
- Utilização de `useEffect` para carregar dados da API e atualizar o armazenamento local.
- Comunicação entre componentes através de props.
- Utilização de `map()` para apresentar listas de produtos.
- Utilização de `filter()` para pesquisa e filtragem.
- Utilização de renderização condicional para apresentar diferentes estados da aplicação.
- Utilização de formulários controlados para gerir os dados dos produtos.
- Utilização de CSS Grid e Flexbox para organizar a interface e permitir a adaptação a dispositivos móveis.

## 8. Limitações conhecidas

- A aplicação depende da disponibilidade da API externa quando não existe um catálogo guardado localmente.
- Os produtos são armazenados no navegador através de localStorage.
- Os dados não são sincronizados entre diferentes dispositivos ou navegadores.
- Os favoritos são mantidos apenas durante a sessão atual.
- Não existe uma base de dados ou servidor de autenticação.

## 9. Instalação e execução

É necessário ter o Node.js instalado.

Clonar o repositório:

`git clone https://github.com/beatrizmos1415-lgtm/glow-beauty.git`

Entrar na pasta:

`cd glow-beauty`

Instalar as dependências:

`npm install`

Iniciar a aplicação:

`npm run dev`

O Vite apresentará o endereço local para abrir a aplicação no navegador.

### Compilação para produção

`npm run build`

### Pré-visualização da compilação

`npm run preview`

---

**Glow Beauty — Beauty is yours.**

Projeto académico — 2026/2027.