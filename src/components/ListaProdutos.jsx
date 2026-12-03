import CardProduto from './CardProduto.jsx'

function ListaProdutos({ produtos, dolar, favoritos, onFavorito, onDetalhes }) {
  return (
    <ul className="grade-produtos">
      {produtos.map((produto) => (
        <li key={produto.id}>
          <CardProduto
            produto={produto}
            dolar={dolar}
            favorito={favoritos.includes(produto.id)}
            onFavorito={() => onFavorito(produto.id)}
            onDetalhes={() => onDetalhes(produto)}
          />
        </li>
      ))}
    </ul>
  )
}

export default ListaProdutos
