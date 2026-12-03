import { nomeCategoria } from '../utils/formatar.js'

function Filtros({
  busca, onBusca, categoria, onCategoria, categorias,
  ordem, onOrdem, soFavoritos, onSoFavoritos, desabilitado,
}) {
  return (
    <section className="filtros" aria-label="Busca e filtros">
      <label className="campo campo-busca">
        <span>Buscar</span>
        <input
          type="search"
          placeholder="Ex.: perfume, relógio, sofá..."
          value={busca}
          onChange={(e) => onBusca(e.target.value)}
          disabled={desabilitado}
        />
      </label>

      <label className="campo">
        <span>Categoria</span>
        <select value={categoria} onChange={(e) => onCategoria(e.target.value)} disabled={desabilitado}>
          <option value="todas">Todas</option>
          {categorias
            .map((slug) => ({ slug, nome: nomeCategoria(slug) }))
            .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
            .map(({ slug, nome }) => (
              <option key={slug} value={slug}>{nome}</option>
            ))}
        </select>
      </label>

      <label className="campo">
        <span>Ordenar</span>
        <select value={ordem} onChange={(e) => onOrdem(e.target.value)} disabled={desabilitado}>
          <option value="relevancia">Relevância</option>
          <option value="menor-preco">Menor preço</option>
          <option value="maior-preco">Maior preço</option>
          <option value="avaliacao">Melhor avaliação</option>
        </select>
      </label>

      <button
        type="button"
        className={`botao-favoritos ${soFavoritos ? 'ativo' : ''}`}
        aria-pressed={soFavoritos}
        onClick={() => onSoFavoritos(!soFavoritos)}
        disabled={desabilitado}
      >
        ♥ {soFavoritos ? 'Mostrando favoritos' : 'Só favoritos'}
      </button>
    </section>
  )
}

export default Filtros
