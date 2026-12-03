// Nomes das categorias da API traduzidos para o português.
const CATEGORIAS = {
  beauty: 'Beleza',
  fragrances: 'Perfumes',
  furniture: 'Móveis',
  groceries: 'Mercado',
  'home-decoration': 'Decoração',
  'kitchen-accessories': 'Cozinha',
  laptops: 'Notebooks',
  'mens-shirts': 'Camisas masculinas',
  'mens-shoes': 'Calçados masculinos',
  'mens-watches': 'Relógios masculinos',
  'mobile-accessories': 'Acessórios para celular',
  motorcycle: 'Motos',
  'skin-care': 'Cuidados com a pele',
  smartphones: 'Smartphones',
  'sports-accessories': 'Esportes',
  sunglasses: 'Óculos de sol',
  tablets: 'Tablets',
  tops: 'Blusas',
  vehicle: 'Veículos',
  'womens-bags': 'Bolsas',
  'womens-dresses': 'Vestidos',
  'womens-jewellery': 'Bijuterias',
  'womens-shoes': 'Calçados femininos',
  'womens-watches': 'Relógios femininos',
}

export function nomeCategoria(slug) {
  return CATEGORIAS[slug] ?? slug
}

// Mostra o preço em reais quando temos a cotação; senão, em dólar.
export function formatarPreco(precoDolar, dolar) {
  if (dolar) {
    return (precoDolar * dolar).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }
  return precoDolar.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}
