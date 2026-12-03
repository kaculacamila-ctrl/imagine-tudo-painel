import { useEffect, useState } from 'react'

const CHAVE = 'imagine-tudo-favoritos'

function lerSalvos() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? []
  } catch {
    return []
  }
}

// Guarda os ids dos produtos favoritos e salva no navegador (localStorage).
export function useFavoritos() {
  const [favoritos, setFavoritos] = useState(lerSalvos)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(favoritos))
    } catch {
      // se o navegador bloquear o armazenamento, os favoritos valem só nesta visita
    }
  }, [favoritos])

  function alternarFavorito(id) {
    setFavoritos((atuais) =>
      atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id],
    )
  }

  return { favoritos, alternarFavorito }
}
