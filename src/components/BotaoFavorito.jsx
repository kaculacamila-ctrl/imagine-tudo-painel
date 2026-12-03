function BotaoFavorito({ ativo, onClick, nome }) {
  return (
    <button
      type="button"
      className={`botao-coracao ${ativo ? 'ativo' : ''}`}
      onClick={onClick}
      aria-pressed={ativo}
      aria-label={ativo ? `Tirar ${nome} dos favoritos` : `Favoritar ${nome}`}
      title={ativo ? 'Tirar dos favoritos' : 'Favoritar'}
    >
      {ativo ? '♥' : '♡'}
    </button>
  )
}

export default BotaoFavorito
