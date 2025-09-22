import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import multer from 'multer'
import fetch from 'node-fetch'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import OpenAI from 'openai'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const port = process.env.PORT || 3001

// Configure OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, join(__dirname, '../uploads/'))
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
})

const upload = multer({ storage: storage })

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(join(__dirname, '../uploads')))

// Test route
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working!' })
})

// Generate text based on emotion
app.post('/api/generate', async (req, res) => {
    try {
        const { emotion } = req.body

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a creative writer generating short, fun paragraphs about cats based on their emotions. Keep responses under 50 words."
                },
                {
                    role: "user",
                    content: `Generate a playful, short paragraph about a cat feeling ${emotion}. Include cute cat behaviors.`
                }
            ],
            max_tokens: 100,
            temperature: 0.8
        })

        // Generate an image using Runway
        const runwayResponse = await fetch('https://api.runwayml.com/v1/inference/generate/text-to-image', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.RUNWAY_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                prompt: `A cute cat looking ${emotion}, digital art style, kawaii`,
                width: 512,
                height: 512,
                num_outputs: 1
            })
        })

        if (!runwayResponse.ok) {
            throw new Error('Runway API request failed')
        }

        const imageData = await runwayResponse.json()

        res.json({
            text: completion.choices[0].message.content,
            generatedImage: imageData.artifacts[0].uri // The URL of the generated image
        })
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ error: 'Failed to generate content' })
    }
})

// Handle file uploads
app.post('/api/upload', upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'sound', maxCount: 1 }
]), (req, res) => {
    try {
        const files = req.files
        res.json({
            image: files.image[0].path,
            sound: files.sound[0].path
        })
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ error: 'Failed to upload files' })
    }
})

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})
