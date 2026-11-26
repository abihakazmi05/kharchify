
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();


const translations = {
  en: {
    home: "Home",
    features: "Features",
    prices: "Prices",
    help: "Help",
    account: "My Account",
    download: "Download App",
    whatYouGet: "WHAT YOU GET",
    getStarted: "GET STARTED",
    questions: "QUESTIONS PEOPLE ASK.",
    explore: "Explore",
    seeAll: "See all",
    bills: "bills",
    transactionHistory: "TRANSACTION HISTORY",
    ready: "READY WHEN YOU ARE",
    ctaTitle: "Make your first bill the easy way.",
    ctaDescription: "Start your free 30-day trial today.",
    ctaButton: "Get Kharchify",
    support: "Please contact Kharchify support for more information."
  },

  hi: {
    home: "होम",
    features: "फीचर्स",
    prices: "कीमतें",
    help: "मदद",
    account: "मेरा अकाउंट",
    download: "ऐप डाउनलोड करें",
    whatYouGet: "आपको क्या मिलेगा",
    getStarted: "शुरुआत करें",
    questions: "लोगों के आम सवाल",
    explore: "जानें",
    seeAll: "सभी देखें",
    bills: "बिल",
    transactionHistory: "लेन-देन का इतिहास",
    ready: "शुरू करने के लिए तैयार?",
    ctaTitle: "अपना पहला बिल आसानी से बनाएं।",
    ctaDescription: "आज ही अपना 30 दिन का मुफ्त ट्रायल शुरू करें।",
    ctaButton: "खर्चिफाई शुरू करें",
    support: "अधिक जानकारी के लिए खर्चिफाई सपोर्ट से संपर्क करें।"
  },

  gu: {
    home: "હોમ",
    features: "સુવિધાઓ",
    prices: "કિંમતો",
    help: "મદદ",
    account: "મારું એકાઉન્ટ",
    download: "એપ ડાઉનલોડ કરો",
    whatYouGet: "તમને શું મળશે",
    getStarted: "શરૂઆત કરો",
    questions: "લોકોના સામાન્ય પ્રશ્નો",
    explore: "વધુ જાણો",
    seeAll: "બધું જુઓ",
    bills: "બિલ",
    transactionHistory: "વ્યવહારનો ઇતિહાસ",
    ready: "શરૂ કરવા તૈયાર છો?",
    ctaTitle: "તમારું પહેલું બિલ સરળતાથી બનાવો.",
    ctaDescription: "આજે જ તમારી 30 દિવસની મફત ટ્રાયલ શરૂ કરો.",
    ctaButton: "ખર્ચિફાઇ શરૂ કરો",
    support: "વધુ માહિતી માટે ખર્ચિફાઇ સપોર્ટનો સંપર્ક કરો."
  },

  mr: {
    home: "होम",
    features: "वैशिष्ट्ये",
    prices: "किंमती",
    help: "मदत",
    account: "माझे खाते",
    download: "अॅप डाउनलोड करा",
    whatYouGet: "तुम्हाला काय मिळेल",
    getStarted: "सुरुवात करा",
    questions: "लोकांचे सामान्य प्रश्न",
    explore: "अधिक जाणून घ्या",
    seeAll: "सर्व पहा",
    bills: "बिले",
    transactionHistory: "व्यवहारांचा इतिहास",
    ready: "सुरू करण्यास तयार आहात?",
    ctaTitle: "तुमचे पहिले बिल सहज तयार करा.",
    ctaDescription: "आजच तुमची 30 दिवसांची मोफत चाचणी सुरू करा.",
    ctaButton: "खर्चिफाय सुरू करा",
    support: "अधिक माहितीसाठी खर्चिफाय सपोर्टशी संपर्क साधा."
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("kharchify-language") || "en"
  );

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("kharchify-language", lang);
  };

  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
