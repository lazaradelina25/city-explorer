import express from 'express'
import cors from 'cors'
import { pool } from './db.js'

const app = express()
app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})

app.all('/api/ecou/:id', (req, res) => {
  res.json({
    params: req.params,
    query: req.query,
    body: req.body,
  })
})

app.get('/api/orase', async (req, res) => {
  const q = (req.query.q || '').trim()
  if (!q) {
    const [randuri] = await pool.query(
      'SELECT id, oras, tara, zile FROM orase ORDER BY oras LIMIT 20'
    )
    return res.json(randuri)
  }
  const [randuri] = await pool.query(
    'SELECT id, oras, tara, zile FROM orase WHERE oras LIKE ? OR tara LIKE ? ORDER BY oras LIMIT 20',
    [`%${q}%`, `%${q}%`]
  )
  res.json(randuri)
})

app.get('/api/destinatii', async (req, res) => {
  const [randuri] = await pool.query(
    'SELECT id, oras, tara, zile, vizitat FROM destinatii ORDER BY id'
  )
  res.json(randuri.map((r) => ({ ...r, vizitat: Boolean(r.vizitat) })))
})

app.post('/api/destinatii', async (req, res) => {
  const { oras, tara, zile, vizitat = false } = req.body
  if (!oras || !tara || !Number.isInteger(Number(zile)) || Number(zile) <= 0) {
    return res.status(400).json({ eroare: 'Date invalide' })
  }
  const [rezultat] = await pool.query(
    'INSERT INTO destinatii (oras, tara, zile, vizitat) VALUES (?, ?, ?, ?)',
    [oras.trim(), tara.trim(), Number(zile), vizitat ? 1 : 0]
  )
  res.status(201).json({
    id: rezultat.insertId,
    oras: oras.trim(),
    tara: tara.trim(),
    zile: Number(zile),
    vizitat: Boolean(vizitat),
  })
})

app.patch('/api/destinatii/:id', async (req, res) => {
  const id = Number(req.params.id)
  const { vizitat } = req.body
  if (typeof vizitat !== 'boolean') {
    return res.status(400).json({ eroare: 'Câmpul vizitat trebuie să fie boolean' })
  }
  const [rezultat] = await pool.query(
    'UPDATE destinatii SET vizitat = ? WHERE id = ?',
    [vizitat ? 1 : 0, id]
  )
  if (rezultat.affectedRows === 0) {
    return res.status(404).json({ eroare: 'Destinație inexistentă' })
  }
  const [randuri] = await pool.query(
    'SELECT id, oras, tara, zile, vizitat FROM destinatii WHERE id = ?',
    [id]
  )
  res.json({ ...randuri[0], vizitat: Boolean(randuri[0].vizitat) })
})

app.delete('/api/destinatii/:id', async (req, res) => {
  const id = Number(req.params.id)
  const [rezultat] = await pool.query('DELETE FROM destinatii WHERE id = ?', [id])
  if (rezultat.affectedRows === 0) {
    return res.status(404).json({ eroare: 'Destinație inexistentă' })
  }
  res.status(204).end()
})

app.listen(3000, () => {
  console.log('API pornit pe http://localhost:3000')
})