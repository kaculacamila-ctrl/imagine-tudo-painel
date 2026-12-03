import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Filtros from './components/Filtros.jsx'
import ListaProdutos from './components/ListaProdutos.jsx'
import DetalhesProduto from './components/DetalhesProduto.jsx'
import Mensagem from './components/Mensagem.jsx'
import Carregando from './components/Carregando.jsx'
import Footer from './components/Footer.jsx'
import { buscarDolar, buscarProdutos } from './services/api.js'
import { useFavoritos } from './hooks/useFavoritos.js'

function App() {
  const [produtos, setProdutos] = useState([])
  const [dolar, setDolar] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('todas')
  const [ordem, setOrdem] = useState('relevancia')
  const [soFavoritos, setSoFavoritos] = useState(false)
  const [produtoAberto, setProdutoAberto] = useState(null)

  const { favoritos, alternarFavorito } = useFavoritos()

  async function carregar() {
    setCarregando(true)
    setErro('')
    try {
      const [lista, cotacao] = await Promise.all([buscarProdutos(), buscarDolar()])
      setProdutos(lista)
      setDolar(cotacao)
    } catch (e) {
      setErro(e.message || 'Algo deu errado ao carregar a vitrine.')
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  const categorias = useMemo(
    () => [...new Set(produtos.map((p) => p.category))],
    [produtos],
  )

  const visiveis = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    let lista = produtos.filter((p) => {
      const combinaBusca =
        !termo ||
        p.title.toLowerCase().includes(termo) ||
        (p.brand ?? '').toLowerCase().includes(termo)
      const combinaCategoria = categoria === 'todas' || p.category === categoria
      const combinaFavorito = !soFavoritos || favoritos.includes(p.id)
      return combinaBusca && combinaCategoria && combinaFavorito
    })
    if (ordem === 'menor-preco') lista = [...lista].sort((a, b) => a.price - b.price)
    if (ordem === 'maior-preco') lista = [...lista].sort((a, b) => b.price - a.price)
    if (ordem === 'avaliacao') lista = [...lista].sort((a, b) => b.rating - a.rating)
    return lista
  }, [produtos, busca, categoria, ordem, soFavoritos, favoritos])

  function limparFiltros() {
    setBusca('')
    setCategoria('todas')
    setOrdem('relevancia')
    setSoFavoritos(false)
  }

  return (
    <>
      <Header totalFavoritos={favoritos.length} />

      <main className="container">
        <section className="intro" aria-labelledby="titulo-vitrine">
          <h2 id="titulo-vitrine">Vitrine Interativa</h2>
          <p>
            Encontre o que você imagina: busque pelo nome, filtre por categoria, compare preços e
            guarde seus favoritos.
          </p>
          {!carregando && !erro && (
            <p className="cotacao">
              {dolar
                ? `Preços em reais, convertidos pela cotação do dólar de hoje: R$ ${dolar.toFixed(2).replace('.', ',')}`
                : 'Não conseguimos a cotação do dólar agora, então os preços aparecem em dólar (US$).'}
            </p>
          )}
        </section>

        <Filtros
          busca={busca}
          onBusca={setBusca}
          categoria={categoria}
          onCategoria={setCategoria}
          categorias={categorias}
          ordem={ordem}
          onOrdem={setOrdem}
          soFavoritos={soFavoritos}
          onSoFavoritos={setSoFavoritos}
          desabilitado={carregando || Boolean(erro)}
        />

        {carregando && <Carregando />}

        {!carregando && erro && (
          <Mensagem titulo="Ops! A vitrine não carregou." texto={erro} acao="Tentar de novo" onAcao={carregar} />
        )}

        {!carregando && !erro && visiveis.length === 0 && (
          <Mensagem
            titulo={soFavoritos && favoritos.length === 0 ? 'Você ainda não tem favoritos.' : 'Nenhum produto encontrado.'}
            texto={soFavoritos && favoritos.length === 0 ? 'Toque no coração de um produto para guardá-lo aqui.' : 'Tente outra palavra ou outra categoria.'}
            acao="Limpar filtros"
            onAcao={limparFiltros}
          />
        )}

        {!carregando && !erro && visiveis.length > 0 && (
          <>
            <p className="contagem" aria-live="polite">
              {visiveis.length} {visiveis.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
            </p>
            <ListaProdutos
              produtos={visiveis}
              dolar={dolar}
              favoritos={favoritos}
              onFavorito={alternarFavorito}
              onDetalhes={setProdutoAberto}
            />
          </>
        )}
      </main>

      <Footer />

      {produtoAberto && (
        <DetalhesProduto
          produto={produtoAberto}
          dolar={dolar}
          favorito={favoritos.includes(produtoAberto.id)}
          onFavorito={() => alternarFavorito(produtoAberto.id)}
          onFechar={() => setProdutoAberto(null)}
        />
      )}
    </>
  )
}

export default App
