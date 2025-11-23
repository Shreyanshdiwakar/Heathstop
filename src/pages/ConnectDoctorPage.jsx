import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Copy, Check, Loader2, Sparkles } from 'lucide-react'

const TRANSLATIONS = {
    en: {
        title: 'Connect with Doctor',
        subtitle: 'Continue your consultation with a certified doctor via e-Sanjeevani',
        abhaLabel: 'ABHA ID (Ayushman Bharat Health Account)',
        abhaPlaceholder: 'Enter your 14-digit ABHA ID',
        abhaHelp: 'Don\'t have an ABHA ID? Create one at',
        summaryTitle: 'Medical Summary for Doctor',
        summaryDesc: 'This summary will be shared with the doctor',
        copySummary: 'Copy Summary',
        copied: 'Copied!',
        connectButton: 'Connect to e-Sanjeevani',
        connecting: 'Connecting...',
        back: 'Back',
        instructions: 'Instructions',
        step1: 'Enter your ABHA ID below',
        step2: 'Copy your medical summary',
        step3: 'Click "Connect to e-Sanjeevani"',
        step4: 'You will be redirected to e-Sanjeevani portal',
        step5: 'Login with your ABHA ID and share the summary with the doctor',
    },
    hi: {
        title: 'डॉक्टर से जुड़ें',
        subtitle: 'ई-संजीवनी के माध्यम से एक प्रमाणित डॉक्टर के साथ अपना परामर्श जारी रखें',
        abhaLabel: 'आभा आईडी (आयुष्मान भारत स्वास्थ्य खाता)',
        abhaPlaceholder: 'अपनी 14-अंकीय आभा आईडी दर्ज करें',
        abhaHelp: 'आभा आईडी नहीं है? यहां बनाएं',
        summaryTitle: 'डॉक्टर के लिए मेडिकल सारांश',
        summaryDesc: 'यह सारांश डॉक्टर के साथ साझा किया जाएगा',
        copySummary: 'सारांश कॉपी करें',
        copied: 'कॉपी हो गया!',
        connectButton: 'ई-संजीवनी से जुड़ें',
        connecting: 'कनेक्ट हो रहा है...',
        back: 'वापस',
        instructions: 'निर्देश',
        step1: 'नीचे अपनी आभा आईडी दर्ज करें',
        step2: 'अपना मेडिकल सारांश कॉपी करें',
        step3: '"ई-संजीवनी से जुड़ें" पर क्लिक करें',
        step4: 'आपको ई-संजीवनी पोर्टल पर रीडायरेक्ट किया जाएगा',
        step5: 'अपनी आभा आईडी से लॉगिन करें और डॉक्टर के साथ सारांश साझा करें',
    }
}

export default function ConnectDoctorPage({ selectedLanguage, conversationData }) {
    const navigate = useNavigate()
    const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.en

    const [abhaId, setAbhaId] = useState('')
    const [isCopied, setIsCopied] = useState(false)
    const [isConnecting, setIsConnecting] = useState(false)

    if (!conversationData.diagnosis) {
        navigate('/consult')
        return null
    }

    const { symptoms, diagnosis } = conversationData

    const generateMedicalSummary = () => {
        return `
MEDICAL SUMMARY - HEALTHSTOP
=============================

Patient ABHA ID: ${abhaId || 'Not provided'}
Date: ${new Date().toLocaleString()}

REPORTED SYMPTOMS:
${symptoms}

AI PRELIMINARY ANALYSIS:
${diagnosis.conditions ? diagnosis.conditions.map(c =>
            `- ${c.name || c.condition} (${c.severity || 'N/A'}): ${c.description || 'No description'}`
        ).join('\n') : JSON.stringify(diagnosis, null, 2)}

RECOMMENDATIONS:
${diagnosis.recommendations ? (Array.isArray(diagnosis.recommendations)
                ? diagnosis.recommendations.join('\n- ')
                : diagnosis.recommendations)
                : 'Please consult with doctor'}

IMPORTANT NOTE:
This is a preliminary AI analysis. Final diagnosis and treatment plan should be determined by a certified medical professional.
    `.trim()
    }

    const handleCopySummary = () => {
        const summary = generateMedicalSummary()
        navigator.clipboard.writeText(summary)
        setIsCopied(true)
        setTimeout(() => setIsCopied(false), 2000)
    }

    const handleConnectToESanjeevani = () => {
        if (!abhaId || abhaId.length < 14) {
            alert('Please enter a valid 14-digit ABHA ID')
            return
        }

        setIsConnecting(true)

        // Generate summary one more time for localStorage
        const summary = generateMedicalSummary()

        // Store in localStorage for browser automation to pick up
        localStorage.setItem('healthstop_abha_id', abhaId)
        localStorage.setItem('healthstop_medical_summary', summary)
        localStorage.setItem('healthstop_timestamp', new Date().toISOString())

        // Redirect to e-Sanjeevani portal
        // The actual e-Sanjeevani URL - they'll need to login with ABHA
        setTimeout(() => {
            window.open('https://esanjeevani.mohfw.gov.in/', '_blank')
            setIsConnecting(false)

            // Show instructions
            alert(`
Your medical summary has been copied!

Next steps:
1. Login to e-Sanjeevani using your ABHA ID
2. Select "Patient" option
3. Choose your preferred doctor/specialty
4. When consulting, paste your medical summary (Ctrl+V / Cmd+V)
5. The doctor will review and provide proper diagnosis

Your ABHA ID: ${abhaId}
      `)
        }, 1000)
    }

    const formatAbhaId = (value) => {
        // Remove non-digits
        const digits = value.replace(/\D/g, '')
        // Limit to 14 digits
        return digits.slice(0, 14)
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* Header */}
                <button
                    onClick={() => navigate('/diagnosis')}
                    className="btn-secondary flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    {t.back}
                </button>

                {/* Title */}
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-display font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                        {t.title}
                    </h2>
                    <p className="text-gray-600">{t.subtitle}</p>
                </div>

                {/* Instructions Card */}
                <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-5 h-5 text-primary-500" />
                        <h3 className="text-lg font-display font-semibold text-primary-700">
                            {t.instructions}
                        </h3>
                    </div>
                    <ol className="space-y-2 text-sm text-gray-700">
                        <li className="flex gap-2">
                            <span className="font-semibold text-primary-600">1.</span>
                            <span>{t.step1}</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-semibold text-primary-600">2.</span>
                            <span>{t.step2}</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-semibold text-primary-600">3.</span>
                            <span>{t.step3}</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-semibold text-primary-600">4.</span>
                            <span>{t.step4}</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="font-semibold text-primary-600">5.</span>
                            <span>{t.step5}</span>
                        </li>
                    </ol>
                </div>

                {/* ABHA ID Input */}
                <div className="glass-card p-6 rounded-2xl space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.abhaLabel}
                        </label>
                        <input
                            type="text"
                            value={abhaId}
                            onChange={(e) => setAbhaId(formatAbhaId(e.target.value))}
                            placeholder={t.abhaPlaceholder}
                            className="input-field font-mono text-lg tracking-wider"
                            maxLength={14}
                        />
                        <p className="text-xs text-gray-500 mt-2">
                            {t.abhaHelp}{' '}
                            <a
                                href="https://abha.abdm.gov.in/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-600 hover:underline inline-flex items-center gap-1"
                            >
                                ABHA Portal
                                <ExternalLink className="w-3 h-3" />
                            </a>
                        </p>
                    </div>
                </div>

                {/* Medical Summary */}
                <div className="glass-card p-6 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-display font-semibold text-primary-700">
                            {t.summaryTitle}
                        </h3>
                        <button
                            onClick={handleCopySummary}
                            className="btn-secondary text-sm flex items-center gap-2"
                        >
                            {isCopied ? (
                                <>
                                    <Check className="w-4 h-4" />
                                    {t.copied}
                                </>
                            ) : (
                                <>
                                    <Copy className="w-4 h-4" />
                                    {t.copySummary}
                                </>
                            )}
                        </button>
                    </div>
                    <p className="text-xs text-gray-500">{t.summaryDesc}</p>
                    <pre className="bg-gray-50 border-2 border-gray-200 rounded-xl p-4 text-xs overflow-x-auto whitespace-pre-wrap font-mono">
                        {generateMedicalSummary()}
                    </pre>
                </div>

                {/* Connect Button */}
                <button
                    onClick={handleConnectToESanjeevani}
                    disabled={isConnecting || !abhaId || abhaId.length < 14}
                    className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isConnecting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            {t.connecting}
                        </>
                    ) : (
                        <>
                            <ExternalLink className="w-5 h-5" />
                            {t.connectButton}
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}
