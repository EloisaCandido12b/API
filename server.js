import express from 'express'

const app = express()
const port = 3333

app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: "Ola, mundo. Estou ultilizando IA do Google"
  })
})

app.listen(port, () => {
  console.log(`Server running on http://localhost:3333`)
})