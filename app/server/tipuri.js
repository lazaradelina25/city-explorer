import { pool } from './db.js'

const [d] = await pool.query('SELECT id, vizitat FROM destinatii LIMIT 1')
const [s] = await pool.query(
  'SELECT COUNT(*) AS nr, SUM(zile) AS total, AVG(zile) AS medie FROM destinatii'
)

const valori = [
  ['id', d[0].id],
  ['vizitat', d[0].vizitat],
  ['COUNT(*)', s[0].nr],
  ['SUM(zile)', s[0].total],
  ['AVG(zile)', s[0].medie],
]

for (const [nume, val] of valori) {
  console.log(nume.padEnd(12), String(val).padEnd(10), typeof val)
}

await pool.end()