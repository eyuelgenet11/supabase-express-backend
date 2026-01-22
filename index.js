import express from 'express'
import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'

dotenv.config() // Load .env variables

const app = express()
app.use(express.json())

// Connect to Supabase backend using Service Role Key
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

// Health check route
app.get('/', (req, res) => {
  res.json({ status: 'Supabase backend running 🚀' })
})

// Example test route (replace 'test' with your table)
app.get('/test', async (req, res) => {
  try {
    const { data, error } = await supabase.from('test').select('*').limit(1)
    if (error) throw error
    res.json({ data })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Render sets the PORT automatically
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
