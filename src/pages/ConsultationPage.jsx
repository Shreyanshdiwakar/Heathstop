import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, Square, Upload, Send, Volume2, Loader2, ArrowLeft, FileText } from 'lucide-react'
import axios from 'axios'

const TRANSLATIONS = {
    en: {
        title: 'Describe Your Symptoms',
        recordVoice: 'Record Voice',
        stopRecording: 'Stop Recording',
        recording: 'Recording...',
        uploadDocument: 'Upload Medical Document',
        orType: 'Or type your symptoms',
        analyzing: 'Analyzing...',
        getDiagnosis: 'Get Diagnosis',
        back: 'Back',
        listenResponse: 'Listen to response',
        transcription: 'Transcription',
    },
    hi: {
        title: 'अपने लक्षण बताएं',
        recordVoice: 'आवाज रिकॉर्ड करें',
        stopRecording: 'रिकॉर्डिंग बंद करें',
        recording: 'रिकॉर्ड हो रहा है...',
        uploadDocument: 'मेडिकल दस्तावेज़ अपलोड करें',
        orType: 'या अपने लक्षण टाइप करें',
        analyzing: 'विश्लेषण कर रहे हैं...',
        getDiagnosis: 'निदान प्राप्त करें',
        back: 'वापस',
        listenResponse: 'प्रतिक्रिया सुनें',
        transcription: 'प्रतिलेख',
    }
}

export default function ConsultationPage({ selectedLanguage, conversationData, setConversationData }) {
    const navigate = useNavigate()
    const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.en

    const [isRecording, setIsRecording] = useState(false)
    const [audioBlob, setAudioBlob] = useState(null)
    const [transcript, setTranscript] = useState('')
    const [symptoms, setSymptoms] = useState('')
    const [uploadedDoc, setUploadedDoc] = useState(null)
    const [isProcessing, setIsProcessing] = useState(false)

    const mediaRecorderRef = useRef(null)
    const audioChunksRef = useRef([])
    const fileInputRef = useRef(null)

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mediaRecorder = new MediaRecorder(stream)
            mediaRecorderRef.current = mediaRecorder
            audioChunksRef.current = []

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data)
                }
            }

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
                setAudioBlob(audioBlob)
                await transcribeAudio(audioBlob)
                stream.getTracks().forEach(track => track.stop())
            }

            mediaRecorder.start()
            setIsRecording(true)
        } catch (error) {
            console.error('Error accessing microphone:', error)
            alert('Please allow microphone access to record your symptoms')
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop()
            setIsRecording(false)
        }
    }

    const transcribeAudio = async (blob) => {
        setIsProcessing(true)
        try {
            const formData = new FormData()
            formData.append('audio', blob, 'recording.webm')
            formData.append('language', selectedLanguage)

            const response = await axios.post('/api/transcribe', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })

            const transcribedText = response.data.text
            setTranscript(transcribedText)
            setSymptoms(prev => prev + ' ' + transcribedText)
        } catch (error) {
            console.error('Transcription error:', error)
            alert('Failed to transcribe audio. Please try again or type your symptoms.')
        } finally {
            setIsProcessing(false)
        }
    }

    const handleFileUpload = async (event) => {
        const file = event.target.files[0]
        if (!file) return

        setUploadedDoc(file)
        setIsProcessing(true)

        try {
            const formData = new FormData()
            formData.append('document', file)

            const response = await axios.post('/api/analyze-document', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })

            const extractedText = response.data.text
            setSymptoms(prev => prev + '\n\nMedical History:\n' + extractedText)
        } catch (error) {
            console.error('Document processing error:', error)
            alert('Failed to process document. Please try again.')
        } finally {
            setIsProcessing(false)
        }
    }

    const handleGetDiagnosis = async () => {
        if (!symptoms.trim()) {
            alert('Please describe your symptoms first')
            return
        }

        setIsProcessing(true)
        try {
            const response = await axios.post('/api/diagnose', {
                symptoms: symptoms,
                language: selectedLanguage
            })

            setConversationData({
                ...conversationData,
                symptoms: symptoms,
                diagnosis: response.data.diagnosis,
                audioTranscript: transcript
            })

            navigate('/diagnosis')
        } catch (error) {
            console.error('Diagnosis error:', error)
            alert('Failed to get diagnosis. Please try again.')
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <button
                        onClick={() => navigate('/')}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {t.back}
                    </button>
                </div>

                <div className="glass-card p-8 rounded-2xl space-y-6">
                    <h2 className="text-3xl font-display font-bold text-center bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                        {t.title}
                    </h2>

                    {/* Voice Recording Section */}
                    <div className="space-y-4">
                        <div className="flex justify-center">
                            {!isRecording ? (
                                <button
                                    onClick={startRecording}
                                    disabled={isProcessing}
                                    className="btn-primary px-8 py-6 text-lg flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Mic className="w-6 h-6" />
                                    {t.recordVoice}
                                </button>
                            ) : (
                                <button
                                    onClick={stopRecording}
                                    className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 rounded-xl font-medium shadow-lg flex items-center gap-3 recording-pulse"
                                >
                                    <Square className="w-6 h-6" fill="currentColor" />
                                    {t.stopRecording}
                                </button>
                            )}
                        </div>

                        {isRecording && (
                            <div className="flex justify-center items-end gap-1 h-12">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="w-2 bg-gradient-to-t from-primary-500 to-primary-300 rounded-full wave-animation"
                                        style={{
                                            height: '100%',
                                            animationDelay: `${i * 0.1}s`
                                        }}
                                    />
                                ))}
                            </div>
                        )}

                        {transcript && (
                            <div className="bg-primary-50 border-2 border-primary-200 rounded-xl p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <FileText className="w-4 h-4 text-primary-600" />
                                    <span className="font-semibold text-primary-900">{t.transcription}:</span>
                                </div>
                                <p className="text-gray-700">{transcript}</p>
                            </div>
                        )}
                    </div>

                    {/* Document Upload Section */}
                    <div className="border-t-2 border-gray-200 pt-6">
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*,.pdf"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isProcessing}
                            className="btn-secondary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Upload className="w-5 h-5" />
                            {t.uploadDocument}
                        </button>
                        {uploadedDoc && (
                            <p className="text-sm text-green-600 mt-2 text-center">
                                ✓ {uploadedDoc.name}
                            </p>
                        )}
                    </div>

                    {/* Text Input Section */}
                    <div className="border-t-2 border-gray-200 pt-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.orType}
                        </label>
                        <textarea
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            placeholder="Type here..."
                            className="input-field resize-none h-32"
                            disabled={isProcessing}
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={handleGetDiagnosis}
                        disabled={isProcessing || !symptoms.trim()}
                        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isProcessing ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                {t.analyzing}
                            </>
                        ) : (
                            <>
                                <Send className="w-5 h-5" />
                                {t.getDiagnosis}
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
