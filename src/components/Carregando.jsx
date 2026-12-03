function Carregando() {
  return (
    <div className="carregando" role="status" aria-live="polite">
      <span className="visualmente-oculto">Carregando produtos...</span>
      <ul className="grade-produtos" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i} className="card card-esqueleto">
            <div className="esqueleto esqueleto-imagem" />
            <div className="card-corpo">
              <div className="esqueleto esqueleto-linha" />
              <div className="esqueleto esqueleto-linha curta" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Carregando
