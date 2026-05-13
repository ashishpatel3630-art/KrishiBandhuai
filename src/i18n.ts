import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "app_name": "Krishi Bandhu AI",
      "tagline": "Your Smart AI Farming Partner",
      "dashboard": "Dashboard",
      "weather": "Weather",
      "disease": "Disease",
      "market": "Market",
      "soil": "Soil",
      "voice_assistant": "Voice Assistant",
      "profile": "Profile",
      "future": "Future Features",
      "smart_advice": "Smart Advice",
      "mandi_prices": "Mandi Prices",
      "crop_health": "Crop Health",
      "irrigation": "Irrigation",
      "logout": "Logout",
      "hi": "नमस्ते",
      "weather_advice": "What should I do in the field today?",
      "coming_soon": "Coming Soon",
      "cover_change": "Change Cover",
      "progressive_farmer": "Progressive Farmer",
      "edit_profile": "Edit Profile",
      "farmer_info": "Farmer Info",
      "mobile_number": "Mobile Number",
      "farming_type": "Farming Type",
      "district": "District",
      "status": "Status",
      "verified_farmer": "Verified Farmer",
      "history": "History",
      "view_all": "View All",
      "premium": "Premium (AI Gold)",
      "premium_desc": "Talk directly to scientists on call and get a drone survey.",
      "join_premium": "Join Premium"
    }
  },
  hi: {
    translation: {
      "app_name": "कृषि बंधु AI",
      "tagline": "आपका स्मार्ट AI खेती साथी",
      "dashboard": "डैशबोर्ड",
      "weather": "मौसम",
      "disease": "रोग पहचान",
      "market": "मंडी भाव",
      "soil": "मिट्टी",
      "voice_assistant": "वॉयस असिस्टेंट",
      "profile": "प्रोफ़ाइल",
      "future": "आगामी सुविधाएँ",
      "smart_advice": "स्मार्ट सलाह",
      "mandi_prices": "मंडी के दाम",
      "crop_health": "फसल का स्वास्थ्य",
      "irrigation": "सिंचाई",
      "logout": "लॉगआउट",
      "hi": "नमस्ते",
      "weather_advice": "आज खेत में क्या करना सही रहेगा?",
      "coming_soon": "जल्द आ रहा है",
      "cover_change": "कवर बदलें",
      "progressive_farmer": "प्रगतिशील किसान",
      "edit_profile": "प्रोफ़ाइल एडिट करें",
      "farmer_info": "किसान जानकारी",
      "mobile_number": "मोबाइल नंबर",
      "farming_type": "खेती का प्रकार",
      "district": "तहसील/जिला",
      "status": "प्रमाणन (Status)",
      "verified_farmer": "जैविक किसान (Verified)",
      "history": "पिछली जांच (History)",
      "view_all": "सभी देखें",
      "premium": "कृषि बंधु प्रीमियम",
      "premium_desc": "सीधे वैज्ञानिकों से कॉल पर बात करें और खेत का ड्रोन सर्वे कराएं।",
      "join_premium": "प्रीमियम ज्वाइन करें"
    }
  },
  mr: {
    translation: {
      "app_name": "कृषी बंधु AI",
      "tagline": "तुमचा स्मार्ट AI शेती भागीदार",
      "dashboard": "डॅशबोर्ड",
      "weather": "हवामान",
      "disease": "रोग ओळख",
      "market": "बाजार भाव",
      "soil": "माती",
      "logout": "बाहेर पडा",
      "cover_change": "कव्हर बदला",
      "progressive_farmer": "प्रगतिशील शेतकरी",
      "edit_profile": "प्रोफाइल संपादित करा",
      "farmer_info": "शेतकरी माहिती",
      "mobile_number": "मोबाईल नंबर",
      "farming_type": "शेतीचा प्रकार",
      "district": "जिल्हा",
      "status": "स्थिती",
      "verified_farmer": "सत्यापित शेतकरी",
      "history": "इतिहास",
      "view_all": "सर्व पहा",
      "premium": "प्रीमियम",
      "premium_desc": "शास्त्रज्ञांशी थेट बोला आणि ड्रोन सर्वेक्षण मिळवा.",
      "join_premium": "प्रीमियममध्ये सामील व्हा"
    }
  },
  pa: {
    translation: {
      "app_name": "ਕ੍ਰਿਸ਼ੀ ਬੰਧੂ AI",
      "tagline": "ਤੁਹਾਡਾ ਸਮਾਰਟ AI ਖੇਤੀ ਸਾਥੀ",
      "dashboard": "ਡੈਸ਼ਬੋਰਡ",
      "weather": "ਮੌਸਮ",
      "disease": "ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ",
      "market": "ਮੰਡੀ ਦੇ ਭਾਅ",
      "soil": "ਮਿੱਟੀ",
      "logout": "ਲਾਗ ਆਊਟ",
      "cover_change": "ਕਵਰ ਬਦਲੋ",
      "progressive_farmer": "ਅਗਾਂਹਵਧੂ ਕਿਸਾਨ",
      "edit_profile": "ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ",
      "farmer_info": "ਕਿਸਾਨ ਜਾਣਕਾਰੀ",
      "mobile_number": "ਮੋਬਾਈਲ ਨੰਬਰ",
      "farming_type": "ਖੇਤੀ ਦੀ ਕਿਸਮ",
      "district": "ਜ਼ਿਲ੍ਹਾ",
      "status": "ਸਥਿਤੀ",
      "verified_farmer": "ਤਸਦੀਕਸ਼ੁਦਾ ਕਿਸਾਨ",
      "history": "ਇਤਿਹਾਸ",
      "view_all": "ਸਾਰੇ ਦੇਖੋ",
      "premium": "ਪ੍ਰੀਮੀਅਮ",
      "premium_desc": "ਵਿਗਿਆਨੀਆਂ ਨਾਲ ਸਿੱਧੀ ਗੱਲ ਕਰੋ ਅਤੇ ਡਰੋਨ ਸਰਵੇਖਣ ਪ੍ਰਾਪਤ ਕਰੋ।",
      "join_premium": "ਪ੍ਰੀਮੀਅਮ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ"
    }
  },
  gu: {
    translation: {
      "app_name": "કૃષિ બંધુ AI",
      "tagline": "તમારા સ્માર્ટ AI ખેતી ભાગીદાર",
      "dashboard": "ડેશબોર્ડ",
      "weather": "હવામાન",
      "disease": "રોગની ઓળખ",
      "market": "બજાર ભાવ",
      "soil": "માટી",
      "logout": "લૉગ આઉટ",
      "cover_change": "કવર બદલો",
      "progressive_farmer": "પ્રગતિશીલ ખેડૂત",
      "edit_profile": "પ્રોફાઇલ સંપાદિત કરો",
      "farmer_info": "ખેડૂત માહિતી",
      "mobile_number": "મોબાઇલ નંબર",
      "farming_type": "ખેતીનો પ્રકાર",
      "district": "જિલ્લો",
      "status": "સ્થિતિ",
      "verified_farmer": "પ્રમાણિત ખેડૂત",
      "history": "ઇતિહાસ",
      "view_all": "બધા જુઓ",
      "premium": "પ્રીમિયમ",
      "premium_desc": "વૈજ્ઞાનિકો સાથે સીધી વાત કરો અને ડ્રોન સર્વેક્ષણ મેળવો.",
      "join_premium": "પ્રીમિયમમાં જોડાઓ"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'hi',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
