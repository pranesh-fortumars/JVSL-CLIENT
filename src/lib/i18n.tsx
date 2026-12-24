import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type SupportedLang = 'en' | 'gu' | 'hi' | 'mr' | 'ta' | 'te' | 'kn' | 'ml' | 'bn';

export const SUPPORTED_LANGUAGES: { code: SupportedLang; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
];

const TRANSLATIONS: Record<SupportedLang, Record<string, string>> = {
  en: {
    home: 'Home',
    about: 'About JVLSD',
    shakhwala: 'Shakhwala',
    freshDaily: 'Fresh Daily',
    bites: 'Bites',
    survey: 'Survey',
    orderNow: 'Order Now',
    contact: 'Contact',
    orderFresh: 'Order Fresh',
    myAccount: 'My Account',
    checkPinTitle: 'Check Your PIN Code',
    enterAddressTitle: 'Enter Your Delivery Address',
    verifyOtpTitle: 'Verify Mobile Number (OTP)',
  },
  gu: {
    home: 'હોમ',
    about: 'JVLSD વિશે',
    shakhwala: 'શાખવાળા',
    freshDaily: 'ફ્રેશ ડેઈલી',
    bites: 'બાઈટ્સ',
    survey: 'સર્વે',
    orderNow: 'હવે ઓર્ડર કરો',
    contact: 'સંપર્ક',
    orderFresh: 'તાજું મંગાવો',
    myAccount: 'મારું ખાતું',
    checkPinTitle: 'તમારો પિન કોડ તપાસો',
    enterAddressTitle: 'તમારું ડિલિવરી સરનામું દાખલ કરો',
    verifyOtpTitle: 'મોબાઇલ નંબર ચકાસો (OTP)',
  },
  hi: {
    home: 'होम',
    about: 'JVLSD के बारे में',
    shakhwala: 'शाखवाला',
    freshDaily: 'फ्रेश डेली',
    bites: 'बाइट्स',
    survey: 'सर्वेक्षण',
    orderNow: 'अभी ऑर्डर करें',
    contact: 'संपर्क',
    orderFresh: 'ताज़ा ऑर्डर करें',
    myAccount: 'मेरा खाता',
    checkPinTitle: 'अपना पिन कोड जांचें',
    enterAddressTitle: 'अपना डिलीवरी पता दर्ज करें',
    verifyOtpTitle: 'मोबाइल नंबर सत्यापित करें (OTP)',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    about: 'JVLSD बद्दल',
    shakhwala: 'शाखवाला',
    freshDaily: 'फ्रेश डेली',
    bites: 'बाइट्स',
    survey: 'सर्वेक्षण',
    orderNow: 'आता ऑर्डर करा',
    contact: 'संपर्क',
    orderFresh: 'ताजे ऑर्डर करा',
    myAccount: 'माझे खाते',
    checkPinTitle: 'तुमचा पिन कोड तपासा',
    enterAddressTitle: 'तुमचा डिलिव्हरी पत्ता प्रविष्ट करा',
    verifyOtpTitle: 'मोबाईल नंबर सत्यापित करा (OTP)',
  },
  ta: {
    home: 'முகப்பு',
    survey: 'கணக்கெடுப்பு',
    orderNow: 'இப்போது ஆர்டர் செய்யுங்கள்',
    contact: 'தொடர்பு',
    orderFresh: 'புதியது ஆர்டர்',
    myAccount: 'என் கணக்கு',
  },
  te: {
    home: 'హోమ్',
    survey: 'సర్వే',
    orderNow: 'ఇప్పుడే ఆర్డర్ చేయండి',
    contact: 'సంప్రదించండి',
    orderFresh: 'తాజా ఆర్డర్',
    myAccount: 'నా ఖాతా',
  },
  kn: {
    home: 'ಮುಖಪುಟ',
    survey: 'ಸಮೀಕ್ಷೆ',
    orderNow: 'ಈಗ ಆರ್ಡರ್ ಮಾಡಿ',
    contact: 'ಸಂಪರ್ಕಿಸಿ',
    orderFresh: 'ತಾಜಾ ಆರ್ಡರ್',
    myAccount: 'ನನ್ನ ಖಾತೆ',
  },
  ml: {
    home: 'ഹോം',
    survey: 'സർവേ',
    orderNow: 'ഇപ്പോൾ ഓർഡർ ചെയ്യുക',
    contact: 'ബന്ധപ്പെടുക',
    orderFresh: 'പുതിയത് ഓർഡർ',
    myAccount: 'എന്റെ അക്കൗണ്ട്',
  },
  bn: {
    home: 'হোম',
    survey: 'জরিপ',
    orderNow: 'এখনই অর্ডার করুন',
    contact: 'যোগাযোগ',
    orderFresh: 'তাজা অর্ডার',
    myAccount: 'আমার অ্যাকাউন্ট',
  },
};

const LANG_STORAGE_KEY = 'jvlsd_lang_v1';

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => TRANSLATIONS.en[key] ?? key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as SupportedLang | null;
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const setLang = (next: SupportedLang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string): string => {
    return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
