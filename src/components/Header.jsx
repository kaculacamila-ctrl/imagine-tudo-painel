function Header({ totalFavoritos }) {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <a className="marca" href="https://kaculacamila-ctrl.github.io/imagine-tudo/">
          <img src="/genio.webp" alt="Logo da Imagine Tudo: gênio azul segurando uma lâmpada mágica" width="52" height="52" />
          <span>
            <strong>Imagine Tudo</strong>
            <small>Possibilidades infinitas em um click</small>
          </span>
        </a>
        <p className="contador-favoritos" aria-label={`${totalFavoritos} produtos favoritos`}>
          <span aria-hidden="true">♥</span> {totalFavoritos}
        </p>
      </div>
    </header>
  )
}

export default Header
