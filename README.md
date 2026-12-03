# 🧞 Imagine Tudo — Vitrine Interativa

Painel interativo feito com **React + Vite** que consome uma **API pública** de produtos e mostra uma vitrine para a loja **Imagine Tudo**, a empresa criada por três irmãs no Desafio 01.

🔗 **Aplicação publicada:** https://imagine-tudo-painel.vercel.app
📁 **Repositório:** https://github.com/kaculacamila-ctrl/imagine-tudo-painel
🌐 **Página institucional (Desafio 01):** https://kaculacamila-ctrl.github.io/imagine-tudo/

---

## 📌 Problema

A Imagine Tudo vende "coisas imagináveis", ou seja, muitos produtos diferentes de várias categorias. Numa página estática, o cliente não consegue procurar um produto, comparar preços nem guardar os que mais gostou. Além disso, preços vindos de fornecedores do exterior estão em dólar, o que confunde quem compra no Brasil.

## 🎯 Objetivo

Criar uma vitrine interativa e responsiva que:

- carrega os produtos de uma API pública;
- permite buscar, filtrar, ordenar e favoritar;
- mostra os detalhes de cada produto;
- converte os preços para reais com a cotação do dólar do dia.

## 🛠️ Tecnologias

- **React 19**, com componentes, `useState`, `useEffect`, `useMemo` e um hook personalizado
- **Vite**
- **JavaScript** (ES Modules) e **Fetch API**
- **CSS3**: variáveis, Grid, Flexbox e media queries
- **localStorage** para salvar os favoritos
- **Vercel** para publicar

## 🌐 APIs utilizadas

| API | Para que serve | Endpoint |
|---|---|---|
| [DummyJSON](https://dummyjson.com/docs/products) | Lista de produtos: nome, preço, categoria, foto, avaliação, descrição e estoque | `https://dummyjson.com/products?limit=0` |
| [AwesomeAPI de Moedas](https://docs.awesomeapi.com.br/api-de-moedas) | Cotação atual do dólar, usada para converter os preços para reais | `https://economia.awesomeapi.com.br/json/last/USD-BRL` |

> Se a cotação não carregar, a vitrine continua funcionando e mostra os preços em dólar (US$).

## ✨ Funcionalidades

- 🔎 **Busca** por nome ou marca do produto
- 🗂️ **Filtro por categoria**, com nomes em português
- ↕️ **Ordenação** por relevância, menor preço, maior preço ou melhor avaliação
- ♥ **Favoritos**, salvos no navegador (continuam lá ao recarregar), com contador no topo e filtro "Só favoritos"
- 🪟 **Detalhes do produto** numa janela (modal) com foto, descrição, marca, avaliação, estoque, envio e garantia
- 💱 **Preços em reais** pela cotação do dólar do dia
- ⏳ **Estados de carregamento** (cards "esqueleto"), **erro** (com botão "Tentar de novo") e **lista vazia** (com botão "Limpar filtros")
- 📱 **Responsivo** para celular, tablet e desktop
- ♿ Acessibilidade: textos alternativos, `aria-label`, foco visível pelo teclado e redução de animações

## 🗂️ Estrutura do projeto

```
imagine-tudo-painel/
├── public/
│   └── genio.webp              # logo da Imagine Tudo
├── src/
│   ├── components/
│   │   ├── Header.jsx          # topo com logo e contador de favoritos
│   │   ├── Filtros.jsx         # busca, categoria, ordenação e "só favoritos"
│   │   ├── ListaProdutos.jsx   # grade de produtos
│   │   ├── CardProduto.jsx     # card de cada produto
│   │   ├── BotaoFavorito.jsx   # botão de coração
│   │   ├── Avaliacao.jsx       # estrelas da avaliação
│   │   ├── DetalhesProduto.jsx # modal de detalhes
│   │   ├── Carregando.jsx      # estado de carregamento
│   │   ├── Mensagem.jsx        # estados de erro e lista vazia
│   │   └── Footer.jsx          # rodapé
│   ├── hooks/
│   │   └── useFavoritos.js     # favoritos salvos no localStorage
│   ├── services/
│   │   └── api.js              # chamadas às APIs
│   ├── utils/
│   │   └── formatar.js         # preço em R$ e nomes das categorias
│   ├── App.jsx                 # estados, filtros e montagem da página
│   ├── main.jsx
│   └── index.css               # estilos e responsividade
├── index.html
├── package.json
└── vite.config.js
```

## ▶️ Como executar

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou mais recente.

```bash
# 1. Clonar o repositório
git clone https://github.com/kaculacamila-ctrl/imagine-tudo-painel.git
cd imagine-tudo-painel

# 2. Instalar as dependências
npm install

# 3. Rodar em modo de desenvolvimento
npm run dev
# abra http://localhost:5173

# 4. (Opcional) Gerar a versão de produção
npm run build
npm run preview
```

## 🚀 Publicação

O projeto está publicado na **Vercel**, conectada a este repositório do GitHub (preset **Vite**, comando `npm run build`, pasta `dist`). Cada novo commit na branch `main` atualiza o site automaticamente.

---

## 🤖 Uso de Inteligência Artificial

### Prompt utilizado

```
Crie um painel interativo com React + Vite para a loja "Imagine Tudo" (mesmo tema e
cores do Desafio 01: roxo, rosa, coral e dourado, fontes Bree Serif e Poppins).
Consuma a API pública DummyJSON para listar produtos e a AwesomeAPI para converter
os preços de dólar para real. Separe em componentes (cabeçalho, filtros, lista, card,
modal de detalhes, rodapé), crie um hook para salvar favoritos no localStorage e
inclua busca, filtro por categoria, ordenação, estados de carregamento, erro e lista
vazia. O layout deve ser responsivo para celular, tablet e desktop.
```

### Objetivo

Usei a IA (Claude, da Anthropic) como apoio para organizar a estrutura de componentes do React, escrever as chamadas às APIs com tratamento de erro, montar o CSS responsivo com a identidade visual da Imagine Tudo e redigir este README. Depois revisei o código, testei a busca, os filtros, os favoritos e o modal em celular, tablet e desktop, e fiz os ajustes de textos e cores.

---

👩‍💻 Desenvolvido por **Camila Barreto**, Desafio 02: Painel Interativo com API Pública.
