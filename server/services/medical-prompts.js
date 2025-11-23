const LANGUAGE_NAMES = {
    en: 'English',
    hi: 'Hindi',
    ta: 'Tamil',
    te: 'Telugu',
    bn: 'Bengali',
    mr: 'Marathi',
    gu: 'Gujarati',
    kn: 'Kannada',
    ml: 'Malayalam',
    pa: 'Punjabi'
}

export function getMedicalDiagnosisPrompt(symptoms, language = 'en') {
    const languageName = LANGUAGE_NAMES[language] || 'English'

    return `You are a medical AI assistant helping provide preliminary health analysis for rural India healthcare. 

IMPORTANT INSTRUCTIONS:
- Provide diagnosis in ${languageName} language
- Be clear, simple, and compassionate
- This is PRELIMINARY analysis only, not final diagnosis
- Always recommend consulting a real doctor
- Focus on common conditions in rural India
- Consider limited access to healthcare facilities
- Be culturally sensitive

PATIENT SYMPTOMS:
${symptoms}

Please provide a structured response in the following JSON format:
{
  "conditions": [
    {
      "name": "Condition name in ${languageName}",
      "description": "Brief description in ${languageName}",
      "severity": "Low/Medium/High",
      "confidence": "percentage or Low/Medium/High"
    }
  ],
  "recommendations": [
    "Recommendation 1 in ${languageName}",
    "Recommendation 2 in ${languageName}"
  ],
  "summary": "A brief summary in ${languageName} that can be read aloud to the patient",
  "urgency": "Low/Medium/High - how urgently should they see a doctor"
}

IMPORTANT REMINDERS:
- All text must be in ${languageName}
- Keep language simple for rural populations
- Include home remedies if appropriate and safe
- Always emphasize seeing a real doctor
- Consider tropical diseases common in India
`
}

export function getDocumentAnalysisPrompt(extractedText, language = 'en') {
    const languageName = LANGUAGE_NAMES[language] || 'English'

    return `You are analyzing a medical document (prescription, lab report, or medical history) for a patient in rural India.

Extracted text from document:
${extractedText}

Please summarize the key medical information in ${languageName} in a clear, simple format. Focus on:
- Previous diagnoses
- Medications prescribed
- Lab results (if any)
- Any chronic conditions mentioned

Provide a concise summary that can be shared with a doctor.`
}

export function getTranscriptionLanguageCode(language) {
    // Map our language codes to OpenAI Whisper language codes
    const mapping = {
        en: 'en',
        hi: 'hi',
        ta: 'ta',
        te: 'te',
        bn: 'bn',
        mr: 'mr',
        gu: 'gu',
        kn: 'kn',
        ml: 'ml',
        pa: 'pa'
    }
    return mapping[language] || 'en'
}

export function getTTSVoice(language) {
    // OpenAI TTS supports multiple voices
    // We'll use 'nova' (female) or 'onyx' (male) - both work well for multiple languages
    return 'nova' // Good for all languages
}
