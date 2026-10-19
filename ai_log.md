# AI Usage Log - City Explorer (Laboratorul 2)

Acest document înregistrează utilizarea asistenței de inteligență artificială pentru dezvoltarea Laboratorului 2 (Vite și JavaScript modern).

## Etape și Asistență AI Utilizată

1. **Inițializarea Proiectului și Curățarea Boilerplate-ului (Vite & React):**
   - *Scop:* Crearea structurii de directoare (`src/data`, `src/utils`, `src/api`) și curățarea codului inițial din `App.jsx` conform cerințelor laboratorului.
   - *Contribuție AI:* Ghidaj pas cu pas pentru comanda `npm create vite@latest`, selectarea variantelor corecte (React + JavaScript) și organizarea modulelor.

2. **Implementarea Exercițiului 1 (Prelucrarea listelor cu metode JS):**
   - *Scop:* Crearea fișierului `src/data/destinatii.js` și a funcțiilor utilitare din `src/utils/destinatii.js` (`map`, `filter`, `reduce`, `sort`).
   - *Contribuție AI:* Verificarea sintaxei pentru funcțiile de tip *arrow functions*, utilizarea corectă a valorii de pornire `0` la `reduce` și formatarea textului cu template literals.

3. **Implementarea Exercițiului 2 (Actualizări imutabile):**
   - *Scop:* Dezvoltarea funcțiilor de modificare a stării fără a altera lista originală (`marcheazaVizitat`, `adaugaDestinatie`, `stergeDestinatie`).
   - *Contribuție AI:* Explicarea modului în care operatorul de *spread* (`...`) și operatorul ternar asigură crearea unor obiecte noi în memorie și păstrarea referințelor neschimbate pentru elementele intacte.

4. **Implementarea Exercițiului 3 (Asynchronous fetch & API calls):**
   - *Scop:* Crearea modulului `src/api/orase.js` și preluarea datelor de la un server extern (`jsonplaceholder.typicode.com`) folosind `async/await` și blocuri `try/catch`.
   - *Contribuție AI:* Ghidaj pentru gestionarea corectă a stărilor HTTP (`response.ok`) și aruncarea manuală a erorilor pentru codurile de eșec (ex. `404`).

## Concluzie
Asistența AI a fost utilizată ca suport tehnic pentru depanare, validarea sintaxei și înțelegerea tiparelor de programare funcțională și imutabilitate specifice ecosistemului modern JavaScript/React.