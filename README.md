# HealthStop 🏥

AI-powered healthcare platform for rural India, enabling users to describe symptoms in their native language, receive preliminary AI diagnosis, and connect with certified doctors via e-Sanjeevani.

## Features ✨

- **Multi-Language Support**: 10+ Indian regional languages (Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, English)
- **Voice Input**: Speak your symptoms using OpenAI Whisper transcription
- **Document Upload**: Upload past medical reports (PDF/images) with OCR
- **AI Diagnosis**: Preliminary health analysis using GPT-4
- **Text-to-Speech**: Listen to diagnosis in your language
- **ABHA Integration**: Connect with ABHA ID
- **e-Sanjeevani**: Seamless doctor consultation booking

## Tech Stack 🛠️

### Frontend
- React 18 + Vite
- Tailwind CSS
- React Router
- Axios
- Lucide Icons

### Backend
- Node.js + Express
- **Google Gemini 1.5 Flash** (multimodal AI for transcription & diagnosis)
- Tesseract.js (OCR for images)
- PDF-parse
- Multer (file uploads)
- Web Speech API (browser-based TTS)

## Setup Instructions 🚀

### Prerequisites
- Node.js (v18 or higher)
- Google Gemini API Key ([Get one here - it's FREE!](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone or navigate to the project**
```bash
cd c:\Users\shrey\OneDrive\Desktop\healthstop
```

2. **Set up environment variables**
```bash
# Copy the example file
copy .env.example .env

# Edit .env and add your Gemini API key
# GEMINI_API_KEY=your_actual_api_key_here
```

3. **Install frontend dependencies**
```bash
npm install
```

4. **Install backend dependencies**
```bash
cd server
npm install
cd ..
```

### Running the Application

You'll need two terminal windows:

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```
The backend will start on `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
The frontend will start on `http://localhost:5173`

Open your browser to `http://localhost:5173`

## Usage Guide 📖

1. **Select Language**: Choose your preferred language from the homepage
2. **Describe Symptoms**: 
   - Record voice (click microphone button)
   - Or upload medical documents
   - Or type symptoms manually
3. **Get Diagnosis**: AI will analyze and provide preliminary diagnosis
4. **Connect to Doctor**: 
   - Enter your ABHA ID
   - Copy the medical summary
   - Click to connect to e-Sanjeevani
   - Share summary with the doctor

## API Endpoints 🔌

### POST `/api/transcribe`
Convert audio to text using Gemini's multimodal capabilities
- Body: `FormData` with `audio` file and `language`
- Returns: `{ text: string, language: string }`

### POST `/api/diagnose`
Get AI medical diagnosis using Gemini 1.5 Flash
- Body: `{ symptoms: string, language: string }`
- Returns: `{ diagnosis: object, language: string }`

### POST `/api/tts`
Text-to-speech information (uses client-side Web Speech API)
- Body: `{ text: string, language: string }`
- Returns: `{ method: 'client-side', text: string, language: string }`

### POST `/api/analyze-document`
Extract text from medical documents using Gemini Vision
- Body: `FormData` with `document` file
- Returns: `{ text: string, rawText: string }`

### POST `/api/validate-abha`
Validate ABHA ID format
- Body: `{ abhaId: string }`
- Returns: `{ valid: boolean }`

## Important Notes ⚠️

- **Medical Disclaimer**: This platform provides **preliminary AI analysis only**. Always consult with certified medical professionals for proper diagnosis and treatment.
  
- **Privacy**: User data is not stored on servers. All processing is done in real-time.

- **e-Sanjeevani**: Since e-Sanjeevani doesn't provide a public API, users are guided to the portal with their medical summary.

- **ABHA ID**: Users can create an ABHA ID at [https://abha.abdm.gov.in/](https://abha.abdm.gov.in/)

## Hackathon Demo Script 🎯

1. Show the beautiful multi-language homepage
2. Select Hindi/regional language
3. Record voice describing symptoms (e.g., "मुझे सिरदर्द और बुखार है")
4. Show real-time transcription
5. Get AI diagnosis with severity levels
6. Listen to diagnosis via text-to-speech
7. Enter ABHA ID and generate summary
8. Demonstrate e-Sanjeevani connection flow

## Project Structure 📁

```
healthstop/
├── src/
│   ├── components/       # Reusable components
│   ├── pages/           # Page components
│   │   ├── HomePage.jsx
│   │   ├── ConsultationPage.jsx
│   │   ├── DiagnosisPage.jsx
│   │   └── ConnectDoctorPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        # Global styles & design system
├── server/
│   ├── routes/
│   │   ├── ai.js        # AI endpoints
│   │   └── abha.js      # ABHA endpoints
│   ├── services/
│   │   ├── openai.js    # OpenAI client
│   │   └── medical-prompts.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## Troubleshooting 🔧

**Microphone not working?**
- Grant browser microphone permissions
- Use HTTPS or localhost only (required by browsers)

**Gemini API errors?**
- Check your API key in `.env`
- Get a free API key at [Google AI Studio](https://aistudio.google.com/app/apikey)
- Check the backend console for detailed errors

**e-Sanjeevani not loading?**
- Ensure you have a valid ABHA ID
- The e-Sanjeevani portal may have downtime
- Try accessing directly: [https://esanjeevani.mohfw.gov.in/](https://esanjeevani.mohfw.gov.in/)

## Future Enhancements 💡

- Browser automation for seamless e-Sanjeevani integration
- Offline mode with local AI models
- SMS/WhatsApp integration for broader reach
- Medical history tracking
- Prescription parsing and reminders
- Integration with more telemedicine platforms

## License 📄

This is a hackathon project for demonstrating AI-powered rural healthcare access.

## Support 💬

For issues or questions, contact the development team.

---

**Built with ❤️ for rural India healthcare accessibility**
