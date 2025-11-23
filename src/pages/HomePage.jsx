import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Mic, FileText, Stethoscope, Globe, ChevronRight } from 'lucide-react'

const LANGUAGES = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
]

const TRANSLATIONS = {
    en: {
        title: 'HealthStop',
        subtitle: 'Free AI-Powered Healthcare for Rural India',
        description: 'Speak to our AI in your language, get preliminary diagnosis, and connect with real doctors through e-Sanjeevani',
        selectLanguage: 'Select Your Language',
        getStarted: 'Get Started',
        features: {
            voice: 'Speak in Your Language',
            voiceDesc: 'Describe your symptoms using voice in 10+ Indian languages',
            ai: 'AI Diagnosis',
            aiDesc: 'Get instant preliminary analysis of your symptoms',
            doctor: 'Connect to Real Doctors',
            doctorDesc: 'Book consultation with certified doctors via e-Sanjeevani',
        }
    },
    hi: {
        title: 'हेल्थस्टॉप',
        subtitle: 'ग्रामीण भारत के लिए मुफ्त एआई-संचालित स्वास्थ्य सेवा',
        description: 'अपनी भाषा में हमारे एआई से बात करें, प्रारंभिक निदान प्राप्त करें, और ई-संजीवनी के माध्यम से असली डॉक्टरों से जुड़ें',
        selectLanguage: 'अपनी भाषा चुनें',
        getStarted: 'शुरू करें',
        features: {
            voice: 'अपनी भाषा में बोलें',
            voiceDesc: '10+ भारतीय भाषाओं में आवाज का उपयोग करके अपने लक्षण बताएं',
            ai: 'एआई निदान',
            aiDesc: 'अपने लक्षणों का तत्काल प्रारंभिक विश्लेषण प्राप्त करें',
            doctor: 'असली डॉक्टरों से जुड़ें',
            doctorDesc: 'ई-संजीवनी के माध्यम से प्रमाणित डॉक्टरों से परामर्श बुक करें',
        }
    }
}

export default function HomePage({ selectedLanguage, setSelectedLanguage }) {
    const navigate = useNavigate()
    const [showLanguageSelector, setShowLanguageSelector] = useState(false)

    const t = TRANSLATIONS[selectedLanguage] || TRANSLATIONS.en

    const handleGetStarted = () => {
        navigate('/consult')
    }

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="p-6 flex justify-between items-center glass-card">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Heart className="w-7 h-7 text-white" fill="currentColor" />
                    </div>
                    <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                        {t.title}
                    </h1>
                </div>

                <button
                    onClick={() => setShowLanguageSelector(!showLanguageSelector)}
                    className="btn-secondary flex items-center gap-2 text-sm"
                >
                    <Globe className="w-4 h-4" />
                    {LANGUAGES.find(l => l.code === selectedLanguage)?.nativeName}
                </button>
            </header>

            {/* Language Selector Dropdown */}
            {showLanguageSelector && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowLanguageSelector(false)}>
                    <div className="glass-card p-6 rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-xl font-display font-semibold mb-4 text-center">{t.selectLanguage}</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {LANGUAGES.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => {
                                        setSelectedLanguage(lang.code)
                                        setShowLanguageSelector(false)
                                    }}
                                    className={`p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${selectedLanguage === lang.code
                                            ? 'border-primary-500 bg-primary-50 shadow-lg'
                                            : 'border-gray-200 hover:border-primary-300'
                                        }`}
                                >
                                    <div className="font-semibold text-gray-900">{lang.nativeName}</div>
                                    <div className="text-xs text-gray-500 mt-1">{lang.name}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-6xl font-display font-bold bg-gradient-to-r from-primary-600 via-secondary-500 to-accent-500 bg-clip-text text-transparent animate-pulse-slow">
                            {t.subtitle}
                        </h2>
                        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto text-balance">
                            {t.description}
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-3 gap-6 mt-12">
                        <div className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                            <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <Mic className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="font-display font-semibold text-lg mb-2">{t.features.voice}</h3>
                            <p className="text-sm text-gray-600">{t.features.voiceDesc}</p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                            <div className="w-14 h-14 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <FileText className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="font-display font-semibold text-lg mb-2">{t.features.ai}</h3>
                            <p className="text-sm text-gray-600">{t.features.aiDesc}</p>
                        </div>

                        <div className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                            <div className="w-14 h-14 bg-gradient-to-br from-accent-400 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                                <Stethoscope className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="font-display font-semibold text-lg mb-2">{t.features.doctor}</h3>
                            <p className="text-sm text-gray-600">{t.features.doctorDesc}</p>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <button
                        onClick={handleGetStarted}
                        className="btn-primary text-lg px-8 py-4 mt-8 inline-flex items-center gap-2 group"
                    >
                        {t.getStarted}
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </main>

            {/* Footer */}
            <footer className="p-4 text-center text-sm text-gray-500">
                <p>Powered by OpenAI • Connected to e-Sanjeevani</p>
            </footer>
        </div>
    )
}
