
const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body
  console.log('Contact received:', name, email, message)
  // Here you'd normally send email or store the message
  res.json({ ok: true, message: 'Received (mock)' })
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log('API server listening on', port))
