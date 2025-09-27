import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "hi" | "hinglish";

type LanguageProviderProps = {
  children: React.ReactNode;
  defaultLanguage?: Language;
};

type LanguageProviderState = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageProviderContext = createContext<LanguageProviderState | undefined>(undefined);

// Translation objects
const translations = {
  en: {
    // App title and branding
    appName: "HealthCheck",
    welcome: "Welcome to HealthCheck",
    
    // Landing page
    landingSubtitle: "Get quick insights about your symptoms with our AI-powered analysis. Start by describing what you're experiencing.",
    enterSymptoms: "Enter Symptoms",
    medicalDisclaimer: "Important Medical Disclaimer",
    disclaimerText: "This app does not provide medical diagnoses and is not a substitute for professional medical advice. For emergencies, seek immediate medical attention. Always consult with healthcare professionals for proper medical evaluation and treatment.",
    securePrivate: "Secure & Private",
    securePrivateDesc: "Your health information stays private",
    aiPowered: "AI-Powered",
    aiPoweredDesc: "Advanced analysis for better insights", 
    safetyFirst: "Safety First",
    safetyFirstDesc: "Clear warnings for serious symptoms",
    
    // Symptom input page
    describeSymptoms: "Describe Your Symptoms",
    searchSymptoms: "Search for symptoms",
    searchPlaceholder: "Type symptoms like 'fever', 'headache', 'cough'...",
    addCustom: "Add",
    selectedSymptoms: "Selected Symptoms",
    commonSymptoms: "Common Symptoms",
    nextButton: "Next",
    
    // Guided questions
    additionalInfo: "Additional Information",
    yourSymptoms: "Your Symptoms",
    howLong: "How long have you been experiencing these symptoms?",
    severity: "How would you rate the severity?",
    mild: "Mild",
    moderate: "Moderate", 
    severe: "Severe",
    additionalSymptoms: "Any additional symptoms?",
    analyzeSymptoms: "Analyze Symptoms",
    
    // Analysis results
    analysisResults: "Analysis Results",
    seekMedicalAttention: "Seek Medical Attention", 
    seekMedicalText: "Based on your symptoms, we recommend consulting with a healthcare professional promptly.",
    connectDoctor: "Connect with a Doctor",
    possibleConditions: "Possible Conditions",
    confidence: "Confidence",
    selfCare: "Self-Care Recommendations",
    redFlags: "Important Warnings",
    nextSteps: "Next Steps",
    newAnalysis: "New Analysis",
    viewHistory: "View History",
    
    // Duration options
    lessThan1Day: "Less than 1 day",
    oneToTwoDays: "1-2 days",
    threeToSevenDays: "3-7 days",
    oneToTwoWeeks: "1-2 weeks",
    moreThanTwoWeeks: "More than 2 weeks",
    
    // Common symptoms 
    fever: "Fever",
    headache: "Headache",
    cough: "Cough",
    fatigue: "Fatigue",
    nausea: "Nausea",
    soreThroat: "Sore throat",
    runnyNose: "Runny nose",
    bodyAches: "Body aches",
    dizziness: "Dizziness",
    shortnessOfBreath: "Shortness of breath",
    stomachPain: "Stomach pain",
    diarrhea: "Diarrhea",
    chills: "Chills",
    lossOfAppetite: "Loss of appetite",
    sneezing: "Sneezing",
    
    // History page
    symptomHistory: "Symptom History",
    clearAll: "Clear All",
    noHistoryYet: "No History Yet",
    noHistoryText: "Your previous symptom checks will appear here for easy reference.",
    
    // Loading
    analyzingSymptoms: "Analyzing your symptoms...",
    aiReviewText: "Our AI is carefully reviewing your symptoms",
    complete: "complete",
    accurate: "Accurate",
    secure: "Secure",
    
    // Common
    back: "Back",
    cancel: "Cancel",
    delete: "Delete",
    view: "View"
  },
  
  hi: {
    // App title and branding  
    appName: "स्वास्थ्य जांच",
    welcome: "स्वास्थ्य जांच में आपका स्वागत है",
    
    // Landing page
    landingSubtitle: "हमारे AI-संचालित विश्लेषण के साथ अपने लक्षणों के बारे में त्वरित जानकारी प्राप्त करें। आप जो अनुभव कर रहे हैं उसका वर्णन करके शुरुआत करें।",
    enterSymptoms: "लक्षण दर्ज करें",
    medicalDisclaimer: "महत्वपूर्ण चिकित्सा अस्वीकरण",
    disclaimerText: "यह ऐप चिकित्सा निदान प्रदान नहीं करता है और पेशेवर चिकित्सा सलाह का विकल्प नहीं है। आपातकाल के लिए, तुरंत चिकित्सा सहायता लें। उचित चिकित्सा मूल्यांकन और उपचार के लिए हमेशा स्वास्थ्य पेशेवरों से सलाह लें।",
    securePrivate: "सुरक्षित और निजी",
    securePrivateDesc: "आपकी स्वास्थ्य जानकारी निजी रहती है",
    aiPowered: "AI-संचालित",
    aiPoweredDesc: "बेहतर अंतर्दृष्टि के लिए उन्नत विश्लेषण",
    safetyFirst: "सुरक्षा पहले",
    safetyFirstDesc: "गंभीर लक्षणों के लिए स्पष्ट चेतावनी",
    
    // Symptom input page
    describeSymptoms: "अपने लक्षणों का वर्णन करें",
    searchSymptoms: "लक्षण खोजें",
    searchPlaceholder: "'बुखार', 'सिरदर्द', 'खांसी' जैसे लक्षण टाइप करें...",
    addCustom: "जोड़ें",
    selectedSymptoms: "चयनित लक्षण",
    commonSymptoms: "सामान्य लक्षण", 
    nextButton: "आगे",
    
    // Guided questions
    additionalInfo: "अतिरिक्त जानकारी",
    yourSymptoms: "आपके लक्षण",
    howLong: "आप कब से इन लक्षणों का अनुभव कर रहे हैं?",
    severity: "आप गंभीरता को कैसे रेट करेंगे?",
    mild: "हल्का",
    moderate: "मध्यम",
    severe: "गंभीर", 
    additionalSymptoms: "कोई अतिरिक्त लक्षण?",
    analyzeSymptoms: "लक्षणों का विश्लेषण करें",
    
    // Analysis results
    analysisResults: "विश्लेषण परिणाम",
    seekMedicalAttention: "चिकित्सा सहायता लें",
    seekMedicalText: "आपके लक्षणों के आधार पर, हम तुरंत किसी स्वास्थ्य पेशेवर से सलाह लेने की सलाह देते हैं।",
    connectDoctor: "डॉक्टर से जुड़ें",
    possibleConditions: "संभावित स्थितियां",
    confidence: "विश्वास",
    selfCare: "स्व-देखभाल सिफारिशें",
    redFlags: "महत्वपूर्ण चेतावनियां",
    nextSteps: "अगले कदम",
    newAnalysis: "नया विश्लेषण",
    viewHistory: "इतिहास देखें",
    
    // History page
    symptomHistory: "लक्षण इतिहास",
    clearAll: "सभी साफ़ करें",
    noHistoryYet: "अभी तक कोई इतिहास नहीं",
    noHistoryText: "आपकी पिछली लक्षण जांच आसान संदर्भ के लिए यहां दिखाई देगी।",
    
    // Loading
    analyzingSymptoms: "आपके लक्षणों का विश्लेषण कर रहे हैं...",
    aiReviewText: "हमारा AI आपके लक्षणों की सावधानीपूर्वक समीक्षा कर रहा है",
    complete: "पूर्ण",
    accurate: "सटीक",
    secure: "सुरक्षित",
    
    // Common
    back: "वापस",
    cancel: "रद्द करें",
    delete: "हटाएं",
    view: "देखें"
  },
  
  hinglish: {
    // App title and branding
    appName: "HealthCheck",
    welcome: "HealthCheck mein aapka swagat hai",
    
    // Landing page
    landingSubtitle: "Hamare AI-powered analysis ke saath apne symptoms ke baare mein quick insights paayiye. Aap jo experience kar rahe hain uska description karne se start kariye.",
    enterSymptoms: "Symptoms Enter Kariye",
    medicalDisclaimer: "Important Medical Disclaimer",
    disclaimerText: "Yeh app medical diagnosis provide nahi karta aur professional medical advice ka replacement nahi hai. Emergency ke liye turant medical attention lein. Proper medical evaluation aur treatment ke liye hamesha healthcare professionals se consult kariye.",
    securePrivate: "Secure & Private",
    securePrivateDesc: "Aapki health information private rehti hai",
    aiPowered: "AI-Powered",
    aiPoweredDesc: "Better insights ke liye advanced analysis",
    safetyFirst: "Safety First",
    safetyFirstDesc: "Serious symptoms ke liye clear warnings",
    
    // Symptom input page
    describeSymptoms: "Apne Symptoms Describe Kariye",
    searchSymptoms: "Symptoms search kariye",
    searchPlaceholder: "'fever', 'headache', 'cough' jaise symptoms type kariye...",
    addCustom: "Add Kariye",
    selectedSymptoms: "Selected Symptoms",
    commonSymptoms: "Common Symptoms",
    nextButton: "Next",
    
    // Guided questions
    additionalInfo: "Additional Information",
    yourSymptoms: "Aapke Symptoms",
    howLong: "Aap kitne time se ye symptoms experience kar rahe hain?",
    severity: "Aap severity ko kaise rate karenge?", 
    mild: "Mild",
    moderate: "Moderate",
    severe: "Severe",
    additionalSymptoms: "Koi additional symptoms?",
    analyzeSymptoms: "Symptoms Analyze Kariye",
    
    // Analysis results
    analysisResults: "Analysis Results",
    seekMedicalAttention: "Medical Attention Lein",
    seekMedicalText: "Aapke symptoms ke basis par, hum recommend karte hain ki aap turant kisi healthcare professional se consult kariye.",
    connectDoctor: "Doctor se Connect Kariye",
    possibleConditions: "Possible Conditions",
    confidence: "Confidence",
    selfCare: "Self-Care Recommendations", 
    redFlags: "Important Warnings",
    nextSteps: "Next Steps",
    newAnalysis: "New Analysis",
    viewHistory: "History Dekhiye",
    
    // History page
    symptomHistory: "Symptom History",
    clearAll: "Sab Clear Kariye", 
    noHistoryYet: "Abhi tak koi History nahi",
    noHistoryText: "Aapke previous symptom checks easy reference ke liye yahan appear honge.",
    
    // Loading
    analyzingSymptoms: "Aapke symptoms analyze kar rahe hain...",
    aiReviewText: "Hamara AI aapke symptoms ki carefully review kar raha hai",
    complete: "complete",
    accurate: "Accurate",
    secure: "Secure",
    
    // Common
    back: "Back",
    cancel: "Cancel",
    delete: "Delete",
    view: "View"
  }
};

export function LanguageProvider({
  children,
  defaultLanguage = "en",
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(
    () => (localStorage.getItem("language") as Language) || defaultLanguage
  );

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageProviderContext.Provider value={value}>
      {children}
    </LanguageProviderContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageProviderContext);

  if (context === undefined)
    throw new Error("useLanguage must be used within a LanguageProvider");

  return context;
};