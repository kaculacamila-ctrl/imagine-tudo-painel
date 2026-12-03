function Mensagem({ titulo, texto, acao, onAcao }) {
  return (
    <div className="mensagem" role="status">
      <img src="/genio.webp" alt="" width="96" height="96" />
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {acao && (
        <button type="button" className="botao" onClick={onAcao}>
          {acao}
        </button>
      )}
    </div>
  )
}

export default Mensagem
