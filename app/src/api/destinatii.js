const BAZA = 'http://127.0.0.1:3000/api/destinatii'

export async function getDestinatii() {
  const raspuns = await fetch(BAZA)
  if (!raspuns.ok) throw new Error('Eroare la încărcarea destinațiilor')
  return raspuns.json()
}

export async function postDestinatie(destinatieNoua) {
  const raspuns = await fetch(BAZA, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(destinatieNoua),
  })
  if (!raspuns.ok) throw new Error('Eroare la adăugarea destinației')
  return raspuns.json()
}

export async function patchDestinatie(id, modificari) {
  const corp =
    typeof modificari === 'boolean' ? { vizitat: modificari } : modificari

  const raspuns = await fetch(`${BAZA}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corp),
  })
  if (!raspuns.ok) throw new Error('Eroare la actualizarea destinației')
  return raspuns.json()
}

export async function deleteDestinatie(id) {
  const raspuns = await fetch(`${BAZA}/${id}`, {
    method: 'DELETE',
  })
  if (!raspuns.ok) throw new Error('Eroare la ștergerea destinației')
}

export const patchVizitat = patchDestinatie
export const incarcaDestinatii = getDestinatii
export const adaugaDestinatie = postDestinatie
export const actualizeazaDestinatie = patchDestinatie
export const stergeDestinatie = deleteDestinatie