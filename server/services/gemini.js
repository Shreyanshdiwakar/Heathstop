import { GoogleGenerativeAI } from '@google/generative-ai'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load .env from project root (two directories up from services)
dotenv.config({ path: join(__dirname, '..', '..', '.env') })

if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  WARNING: GEMINI_API_KEY not found in environment variables')
    console.warn('Get your API key from: https://aistudio.google.com/app/apikey')
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

// Get Gemini 1.5 Flash model for fast, efficient responses
export function getGeminiModel(modelName = 'gemini-2.5-flash') {
    return genAI.getGenerativeModel({ model: modelName })
}

export default genAI
