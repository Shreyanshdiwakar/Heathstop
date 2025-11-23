import express from 'express'
import openai from '../services/openai.js'
import { upload } from '../middleware/upload.js'
import { getMedicalDiagnosisPrompt, getDocumentAnalysisPrompt, getTranscriptionLanguageCode } from '../services/medical-prompts.js'
import pdfParse from 'pdf-parse'
import fs from 'fs'
import path from 'path'
import os from 'os'

const router = express.Router()

// Helper to create temp file from buffer
const createTempFile = async (buffer, originalName) => {
    const tempDir = os.tmpdir()
    const tempFilePath = path.join(tempDir, `upload-${Date.now()}-${originalName}`)
    await fs.promises.writeFile(tempFilePath, buffer)
    return tempFilePath
}

// POST /api/transcribe - Convert speech to text using OpenAI Whisper
router.post('/transcribe', upload.single('audio'), async (req, res) => {
    let tempFilePath = null
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' })
        }

        const language = req.body.language || 'en'
        const whisperLanguage = getTranscriptionLanguageCode(language)

        // Create temp file for OpenAI API
        tempFilePath = await createTempFile(req.file.buffer, 'audio.webm')

        const transcription = await openai.audio.transcriptions.create({
            file: fs.createReadStream(tempFilePath),
            model: 'whisper-1',
            language: whisperLanguage,
        })

        res.json({
            text: transcription.text.trim(),
            language: language
        })
    } catch (error) {
        console.error('Transcription error:', error)
        res.status(500).json({
            error: 'Failed to transcribe audio',
            message: error.message
        })
    } finally {
        // Cleanup temp file
        if (tempFilePath) {
            fs.unlink(tempFilePath, (err) => {
                if (err) console.error('Error deleting temp file:', err)
            })
        }
    }
})

// POST /api/diagnose - Get AI diagnosis from symptoms using OpenAI GPT-4
router.post('/diagnose', async (req, res) => {
    try {
        const { symptoms, language = 'en' } = req.body

        if (!symptoms) {
            return res.status(400).json({ error: 'No symptoms provided' })
        }

        const prompt = getMedicalDiagnosisPrompt(symptoms, language)

        console.log('Requesting diagnosis from OpenAI...')
        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-4o', // Using GPT-4o for best performance
            response_format: { type: 'json_object' }, // Force JSON mode
            temperature: 0.7,
        })
        console.log('OpenAI response received')

        const diagnosisText = completion.choices[0].message.content
        const diagnosis = JSON.parse(diagnosisText)

        res.json({
            diagnosis: diagnosis,
            language: language
        })
    } catch (error) {
        console.error('Diagnosis error:', error)
        res.status(500).json({
            error: 'Failed to generate diagnosis',
            message: error.message
        })
    }
})

// POST /api/tts - Convert text to speech using Web Speech API (client-side)
router.post('/tts', async (req, res) => {
    try {
        const { text, language = 'en' } = req.body

        if (!text) {
            return res.status(400).json({ error: 'No text provided' })
        }

        // Return text and language for client-side Web Speech API
        res.json({
            method: 'client-side',
            text: text,
            language: language,
            message: 'Use browser Web Speech API for TTS'
        })
    } catch (error) {
        console.error('TTS error:', error)
        res.status(500).json({
            error: 'Failed to process TTS request',
            message: error.message
        })
    }
})

// POST /api/analyze-document - Extract text from medical documents
router.post('/analyze-document', upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No document provided' })
        }

        const language = req.body.language || 'en'
        let extractedText = ''

        // Check file type
        if (req.file.mimetype === 'application/pdf') {
            // Parse PDF
            const pdfData = await pdfParse(req.file.buffer)
            extractedText = pdfData.text
        } else if (req.file.mimetype.startsWith('image/')) {
            // Use OpenAI Vision for images
            const base64Image = req.file.buffer.toString('base64')
            const dataUrl = `data:${req.file.mimetype};base64,${base64Image}`

            const response = await openai.chat.completions.create({
                model: 'gpt-4o',
                messages: [
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: 'This is a medical document (prescription, lab report, or medical history). Extract all text and medical information from this image. Provide a clear transcription of all visible text.' },
                            {
                                type: 'image_url',
                                image_url: {
                                    url: dataUrl,
                                },
                            },
                        ],
                    },
                ],
            })

            extractedText = response.choices[0].message.content
        } else {
            return res.status(400).json({ error: 'Unsupported file type. Please upload PDF or image' })
        }

        // Use OpenAI to summarize the extracted text
        const prompt = getDocumentAnalysisPrompt(extractedText, language)
        
        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'gpt-4o',
        })

        const summary = completion.choices[0].message.content

        res.json({
            text: summary,
            rawText: extractedText,
            language: language
        })
    } catch (error) {
        console.error('Document analysis error:', error)
        res.status(500).json({
            error: 'Failed to analyze document',
            message: error.message
        })
    }
})

export default router
