// Funções que conversam com as APIs públicas.
// DummyJSON: catálogo de produtos (https://dummyjson.com/docs/products)
// AwesomeAPI: cotação do dólar (https://docs.awesomeapi.com.br/api-de-moedas)

const PRODUTOS_URL = 'https://dummyjson.com/products?limit=0'
const DOLAR_URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL'

export async function buscarProdutos() {
  const resposta = await fetch(PRODUTOS_URL)
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os produtos.')
  }
  const dados = await resposta.json()
  return dados.products
}

// Retorna o valor do dólar em reais ou null se a API de câmbio falhar.
export async function buscarDolar() {
  try {
    const resposta = await fetch(DOLAR_URL)
    if (!resposta.ok) return null
    const dados = await resposta.json()
    const valor = Number(dados.USDBRL?.bid)
    return Number.isFinite(valor) ? valor : null
  } catch {
    return null
  }
}
