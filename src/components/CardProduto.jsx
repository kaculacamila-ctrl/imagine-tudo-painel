import BotaoFavorito from './BotaoFavorito.jsx'
import Avaliacao from './Avaliacao.jsx'
import { formatarPreco, nomeCategoria } from '../utils/formatar.js'

function CardProduto({ produto, dolar, favorito, onFavorito, onDetalhes }) {
  return (
    <article className="card">
      <BotaoFavorito ativo={favorito} onClick={onFavorito} nome={produto.title} />
      <img
        className="card-imagem"
        src={produto.thumbnail}
        alt={`Foto do produto ${produto.title}`}
        loading="lazy"
        width="300"
        height="300"
      />
      <div className="card-corpo">
        <p className="card-categoria">{nomeCategoria(produto.category)}</p>
        <h3>{produto.title}</h3>
        <Avaliacao nota={produto.rating} />
        <p className="card-preco">{formatarPreco(produto.price, dolar)}</p>
        <button type="button" className="botao" onClick={onDetalhes}>
          Ver detalhes
        </button>
      </div>
    </article>
  )
}

export default CardProduto
