import { useEffect, useRef } from 'react'
import BotaoFavorito from './BotaoFavorito.jsx'
import Avaliacao from './Avaliacao.jsx'
import { formatarPreco, nomeCategoria } from '../utils/formatar.js'

function DetalhesProduto({ produto, dolar, favorito, onFavorito, onFechar }) {
  const dialogo = useRef(null)

  useEffect(() => {
    dialogo.current?.showModal()
  }, [])

  const estoque =
    produto.stock > 10 ? 'Em estoque' : produto.stock > 0 ? `Últimas ${produto.stock} unidades` : 'Sem estoque'

  return (
    <dialog
      ref={dialogo}
      className="detalhes"
      aria-labelledby="titulo-detalhes"
      onClose={onFechar}
      onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
    >
      <div className="detalhes-conteudo">
        <button type="button" className="botao-fechar" onClick={() => dialogo.current.close()} aria-label="Fechar detalhes">
          ✕
        </button>
        <img src={produto.images?.[0] ?? produto.thumbnail} alt={`Foto do produto ${produto.title}`} width="400" height="400" />
        <div className="detalhes-texto">
          <p className="card-categoria">{nomeCategoria(produto.category)}</p>
          <h2 id="titulo-detalhes">{produto.title}</h2>
          {produto.brand && <p className="detalhes-marca">Marca: {produto.brand}</p>}
          <Avaliacao nota={produto.rating} />
          <p className="detalhes-descricao">{produto.description}</p>
          <dl className="detalhes-lista">
            <div><dt>Preço</dt><dd className="card-preco">{formatarPreco(produto.price, dolar)}</dd></div>
            <div><dt>Estoque</dt><dd>{estoque}</dd></div>
            {produto.shippingInformation && <div><dt>Envio</dt><dd>{produto.shippingInformation}</dd></div>}
            {produto.warrantyInformation && <div><dt>Garantia</dt><dd>{produto.warrantyInformation}</dd></div>}
          </dl>
          <div className="detalhes-acoes">
            <BotaoFavorito ativo={favorito} onClick={onFavorito} nome={produto.title} />
            <span>{favorito ? 'Está nos seus favoritos' : 'Adicionar aos favoritos'}</span>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default DetalhesProduto
