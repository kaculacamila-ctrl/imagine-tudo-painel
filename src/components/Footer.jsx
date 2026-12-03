function Footer() {
  return (
    <footer className="rodape">
      <div className="container">
        <p className="rodape-marca">Imagine Tudo</p>
        <p>
          Produtos da API pública{' '}
          <a href="https://dummyjson.com/docs/products" target="_blank" rel="noopener noreferrer">DummyJSON</a>{' '}
          e cotação da{' '}
          <a href="https://docs.awesomeapi.com.br/api-de-moedas" target="_blank" rel="noopener noreferrer">AwesomeAPI</a>.
          Dados demonstrativos.
        </p>
        <p className="rodape-copy">© 2026 Imagine Tudo · Feito com sonho por três irmãs</p>
      </div>
    </footer>
  )
}

export default Footer
