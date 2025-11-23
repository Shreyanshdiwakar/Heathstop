import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, AlertCircle, ChevronRight, Download, Volume2, Loader2 } from 'lucide-react'

const TRANSLATIONS = {
    en: {
        title: 'AI Preliminary Diagnosis',
        disclaimer: 'IMPORTANT: This is a preliminary AI analysis only. Please consult with a real doctor for proper diagnosis and treatment.',
        symptoms: 'Your Symptoms',
        diagnosis: 'Potential Conditions',
        recommendations: 'Recommendations',
        connectDoctor: 'Connect to Doctor Now',
        downloadSummary: 'Download Summary',
        listenDiagnosis: 'Listen to Diagnosis',
        back: 'Back',
        severity: 'Severity',
    },
    hi: {
        title: 'एआई प्रारंभिक निदान',
        disclaimer: 'महत्वपूर्ण: यह केवल एक प्रारंभिक एआई विश्लेषण है। कृपया उचित निदान और उपचार के लिए एक असली डॉक्टर से परामर्श करें।',
        symptoms: 'आपके लक्षण',
        diagnosis: 'संभावित स्थितियां',
        recommendations: 'सिफारिशें',
        connectDoctor: 'अब डॉक्टर से जुड़ें',
        downloadSummary: 'सारांश डाउनलोड करें',
        listenDiagnosis: 'निदान सुनें',
        back: 'वापस',
        severity: 'गंभीरता',
    }
}

export default function DiagnosisPage({ selectedLanguage, conversationData }) {
    const navigate = useNavigate()
    const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.en
    const [isPlayingAudio, setIsPlayingAudio] = useState(false)

    if (!conversationData.diagnosis) {
        navigate('/consult')
        return null
    }

    const { symptoms, diagnosis } = conversationData

    const handleDownloadSummary = () => {
        const summaryText = `
HEALTHSTOP - MEDICAL SUMMARY
============================

SYMPTOMS:
${symptoms}

PRELIMINARY DIAGNOSIS:
${JSON.stringify(diagnosis, null, 2)}

DISCLAIMER:
This is a preliminary AI analysis only. Please consult with a certified doctor for proper diagnosis and treatment.

Date: ${new Date().toLocaleDateString()}
    `.trim()

        const blob = new Blob([summaryText], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `healthstop-summary-${Date.now()}.txt`
        a.click()
        URL.revokeObjectURL(url)
    }

    const handleListenDiagnosis = () => {
        if (!('speechSynthesis' in window)) {
            alert('Text-to-speech is not supported in your browser')
            return
        }

        setIsPlayingAudio(true)

        try {
            const textToSpeak = diagnosis.summary || JSON.stringify(diagnosis)

            // Use Web Speech API (built into browsers)
            const utterance = new SpeechSynthesisUtterance(textToSpeak)

            // Set language based on selected language
            const langCodes = {
                en: 'en-IN',
                hi: 'hi-IN',
                ta: 'ta-IN',
                te: 'te-IN',
                bn: 'bn-IN',
                mr: 'mr-IN',
                gu: 'gu-IN',
                kn: 'kn-IN',
                ml: 'ml-IN',
                pa: 'pa-IN'
            }
            utterance.lang = langCodes[selectedLanguage] || 'en-IN'

            utterance.onend = () => {
                setIsPlayingAudio(false)
            }

            utterance.onerror = (error) => {
                console.error('TTS error:', error)
                setIsPlayingAudio(false)
                alert('Failed to play audio. Please try again.')
            }

            window.speechSynthesis.speak(utterance)
        } catch (error) {
            console.error('TTS error:', error)
            setIsPlayingAudio(false)
            alert('Failed to play audio. Please try again.')
        }
    }

    const getSeverityColor = (severity) => {
        switch (severity?.toLowerCase()) {
            case 'high':
            case 'severe':
                return 'text-red-600 bg-red-50 border-red-200'
            case 'medium':
            case 'moderate':
                return 'text-orange-600 bg-orange-50 border-orange-200'
            case 'low':
            case 'mild':
                return 'text-yellow-600 bg-yellow-50 border-yellow-200'
            default:
                return 'text-gray-600 bg-gray-50 border-gray-200'
        }
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => navigate('/consult')}
                        className="btn-secondary flex items-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {t.back}
                    </button>

                    <div className="flex gap-2">
                        <button
                            onClick={handleListenDiagnosis}
                            disabled={isPlayingAudio}
                            className="btn-secondary flex items-center gap-2"
                        >
                            {isPlayingAudio ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Volume2 className="w-4 h-4" />
                            )}
                        </button>

                        <button
                            onClick={handleDownloadSummary}
                            className="btn-secondary flex items-center gap-2"
                        >
                            <Download className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Disclaimer */}
                <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900 font-medium">
                        {t.disclaimer}
                    </p>
                </div>

                {/* Title */}
                <h2 className="text-3xl font-display font-bold text-center bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                    {t.title}
                </h2>

                {/* Symptoms Section */}
                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="text-xl font-display font-semibold mb-3 text-primary-700">
                        {t.symptoms}
                    </h3>
                    <p className="text-gray-700 whitespace-pre-line">{symptoms}</p>
                </div>

                {/* Diagnosis Section */}
                <div className="glass-card p-6 rounded-2xl space-y-4">
                    <h3 className="text-xl font-display font-semibold text-primary-700">
                        {t.diagnosis}
                    </h3>

                    {diagnosis.conditions && diagnosis.conditions.length > 0 ? (
                        <div className="space-y-3">
                            {diagnosis.conditions.map((condition, index) => (
                                <div
                                    key={index}
                                    className="border-2 border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex items-start justify-between mb-2">
                                        <h4 className="font-semibold text-lg text-gray-900">
                                            {condition.name || condition.condition}
                                        </h4>
                                        {condition.severity && (
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium border-2 ${getSeverityColor(condition.severity)}`}>
                                                {condition.severity}
                                            </span>
                                        )}
                                    </div>
                                    {condition.description && (
                                        <p className="text-gray-600 text-sm mb-2">{condition.description}</p>
                                    )}
                                    {condition.confidence && (
                                        <p className="text-xs text-gray-500">Confidence: {condition.confidence}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-gray-600">
                            {diagnosis.summary || JSON.stringify(diagnosis, null, 2)}
                        </div>
                    )}
                </div>

                {/* Recommendations Section */}
                {diagnosis.recommendations && (
                    <div className="glass-card p-6 rounded-2xl">
                        <h3 className="text-xl font-display font-semibold mb-3 text-primary-700">
                            {t.recommendations}
                        </h3>
                        <ul className="space-y-2">
                            {Array.isArray(diagnosis.recommendations) ? (
                                diagnosis.recommendations.map((rec, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <span className="text-primary-500 mt-1">•</span>
                                        <span className="text-gray-700">{rec}</span>
                                    </li>
                                ))
                            ) : (
                                <li className="text-gray-700">{diagnosis.recommendations}</li>
                            )}
                        </ul>
                    </div>
                )}

                {/* Connect to Doctor CTA */}
                <button
                    onClick={() => navigate('/connect-doctor')}
                    className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2 group"
                >
                    {t.connectDoctor}
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    )
}
