import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ConsultationPage from './pages/ConsultationPage'
import DiagnosisPage from './pages/DiagnosisPage'
import ConnectDoctorPage from './pages/ConnectDoctorPage'

function App() {
    const [selectedLanguage, setSelectedLanguage] = useState('en')
    const [conversationData, setConversationData] = useState({
        symptoms: '',
        diagnosis: null,
        audioTranscript: '',
        medicalHistory: null
    })

    return (
        <Router>
            <div className="min-h-screen">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <HomePage
                                selectedLanguage={selectedLanguage}
                                setSelectedLanguage={setSelectedLanguage}
                            />
                        }
                    />
                    <Route
                        path="/consult"
                        element={
                            <ConsultationPage
                                selectedLanguage={selectedLanguage}
                                conversationData={conversationData}
                                setConversationData={setConversationData}
                            />
                        }
                    />
                    <Route
                        path="/diagnosis"
                        element={
                            <DiagnosisPage
                                selectedLanguage={selectedLanguage}
                                conversationData={conversationData}
                            />
                        }
                    />
                    <Route
                        path="/connect-doctor"
                        element={
                            <ConnectDoctorPage
                                selectedLanguage={selectedLanguage}
                                conversationData={conversationData}
                            />
                        }
                    />
                </Routes>
            </div>
        </Router>
    )
}

export default App
