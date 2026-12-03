function Avaliacao({ nota }) {
  return (
    <p className="avaliacao" aria-label={`Avaliação ${nota.toFixed(1)} de 5`}>
      <span aria-hidden="true">★</span> {nota.toFixed(1).replace('.', ',')}
    </p>
  )
}

export default Avaliacao
