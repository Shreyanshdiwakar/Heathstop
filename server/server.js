import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import aiRoutes from './routes/ai.js'
import abhaRoutes from './routes/abha.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load .env from parent directory (project root)
dotenv.config({ path: join(__dirname, '..', '.env') })

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api', aiRoutes)
app.use('/api', abhaRoutes)

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'HealthStop API is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err)
    res.status(500).json({
        error: 'Internal server error',
        message: err.message
    })
})

app.listen(PORT, () => {
    console.log(`🏥 HealthStop server running on http://localhost:${PORT}`)
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
})
