const BAZA = 'http://127.0.0.1:3000/api/destinatii'

export async function getOrase(text) {
  const url = text ? `${BAZA}?q=${encodeURIComponent(text)}` : BAZA
  const raspuns = await fetch(url)
  if (!raspuns.ok) throw new Error('Eroare la căutarea orașelor')
  return raspuns.json()
}

export const cautaOrase = getOrase