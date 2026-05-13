import React, { useState, useRef } from 'react';
import { Camera, Upload, RefreshCcw, Info, CheckCircle, AlertTriangle, Phone, Loader2, X, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { cn } from '../lib/utils';

export default function DiseaseDetector() {
  const { t } = useTranslation();
  const { language, addPoints } = useStore();
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState<any | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setScanProgress(0);
    
    // Simulate AI Scan Progress
    const interval = setInterval(() => {
        setScanProgress(prev => {
            if (prev >= 90) {
                clearInterval(interval);
                return 90;
            }
            return prev + Math.floor(Math.random() * 15);
        });
    }, 300);

    try {
      const API_KEY = process.env.GEMINI_API_KEY || '';
      
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];

      const prompt = `Identify the crop disease in this image. Respond ONLY with a valid JSON object (no markdown, no backticks). The JSON must have these exact keys: "disease" (name of disease, preferably with Hindi translation in brackets, e.g. "Wheat Rust (गेहूं का रतुआ रोग)"), "severity" (Low, Medium, or High), "treatment_hi" (treatment advice in Hindi), "treatment_en" (treatment advice in English), and "confidence" (number between 0 and 100). If it's not a crop or no disease is found, return "disease": "Healthy/Unknown", etc.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: prompt },
              { inline_data: { mime_type: mimeType, data: base64Data } }
            ]
          }]
        })
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      const textResult = data.candidates[0].content.parts[0].text;
      
      // Clean up markdown formatting if any
      const jsonStr = textResult.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsedResult = JSON.parse(jsonStr);

      clearInterval(interval);
      setScanProgress(100);
      setResult(parsedResult);
      if (parsedResult.disease !== "Scan Failed / Unknown Error" && parsedResult.disease !== "Healthy/Unknown") {
        addPoints(50);
      }
    } catch (error) {
      console.error("Gemini Vision API Error:", error);
      clearInterval(interval);
      setScanProgress(100);
      setResult({
        disease: "Scan Failed / Unknown Error",
        severity: "Unknown",
        treatment_hi: "कृपया पुनः प्रयास करें। (Please try again)",
        treatment_en: "Failed to analyze image. Please check API key or try again.",
        confidence: 0
      });
    } finally {
      setTimeout(() => setIsAnalyzing(false), 500);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] overflow-hidden border border-white/5 shadow-2xl relative group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-emerald-500/10 transition-all pointer-events-none" />
      
      <div className="p-8 border-b border-white/5 relative z-10 flex justify-between items-center bg-white/5">
        <div>
          <h3 className="text-2xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
              <Camera size={24} className="text-emerald-950" />
            </div>
            {t('disease')}
          </h3>
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.2em] mt-2 ml-1">AI Smart Diagnosis</p>
        </div>
        <div className="px-5 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
            {isAnalyzing ? 'Analyzing...' : 'Ready to Scan'}
        </div>
      </div>

      <div className="p-8">
        {!image ? (
          <div 
            onClick={triggerUpload}
            className="border-4 border-dashed border-white/5 bg-white/5 rounded-[32px] p-16 flex flex-col items-center gap-6 cursor-pointer hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-24 h-24 bg-white/5 backdrop-blur-md rounded-3xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all border border-white/10 shadow-xl">
              <Upload className="text-emerald-400" size={48} />
            </div>
            <div className="text-center relative z-10">
              <p className="font-black text-2xl text-white tracking-tight">{language === 'hi' ? 'फसल की फोटो अपलोड करें' : 'Upload Crop Photo'}</p>
              <p className="text-emerald-400/50 text-xs font-bold mt-2 uppercase tracking-widest">{language === 'hi' ? 'पत्ती की इमेज चुनें या ड्रैग करें' : 'Click or drag & drop leaf image'}</p>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*"
            />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="relative aspect-video rounded-[32px] overflow-hidden shadow-2xl border border-white/10 group">
              <img src={image} alt="Crop Scan" className="w-full h-full object-cover" />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-emerald-950/80 flex items-center justify-center backdrop-blur-xl z-20">
                  <div className="flex flex-col items-center gap-8">
                    <div className="relative">
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-24 h-24 border-2 border-emerald-500/10 border-t-emerald-400 rounded-full" 
                      />
                      <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-400 animate-pulse" size={40} />
                    </div>
                    <div className="text-center space-y-2 w-full px-8">
                       <p className="text-emerald-400 font-black text-xs tracking-[0.3em] uppercase">{language === 'hi' ? 'AI विश्लेषण कर रहा है' : 'AI is Analyzing'}</p>
                       <p className="text-white font-bold text-sm opacity-50 italic">{language === 'hi' ? 'रोग के लक्षण खोज रहे हैं...' : 'Predicting disease signature...'}</p>
                       <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
                           <div 
                             className="h-full bg-emerald-400 transition-all duration-300" 
                             style={{ width: `${scanProgress}%` }}
                           />
                       </div>
                    </div>
                  </div>
                </div>
              )}
              <button 
                onClick={() => setImage(null)} 
                className="absolute top-6 right-6 p-3 bg-red-500/20 hover:bg-red-500 text-white rounded-2xl backdrop-blur-md transition-all border border-red-500/30 group-hover:scale-110"
              >
                <X size={20} />
              </button>
              
              {isAnalyzing && (
                <motion.div 
                  initial={{ top: 0 }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_rgba(52,211,153,0.8)] z-30"
                />
              )}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={analyzeImage}
                disabled={isAnalyzing}
                className="flex-1 bg-[#86efac] text-emerald-950 py-5 rounded-[24px] font-black flex items-center justify-center gap-3 shadow-[0_10px_25px_-5px_rgba(134,239,172,0.3)] hover:shadow-[0_15px_30px_-5px_rgba(134,239,172,0.5)] hover:-translate-y-0.5 active:scale-95 transition-all text-xs uppercase tracking-[0.2em] border-t border-white/40 disabled:opacity-50"
              >
                {isAnalyzing ? <Loader2 className="animate-spin" /> : <RefreshCcw size={18} />}
                {language === 'hi' ? 'जांच शुरू करें' : 'Start Scanning'}
              </button>
            </div>

            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="bg-white/5 backdrop-blur-md p-8 rounded-[32px] border border-white/10 space-y-8 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full -mr-12 -mt-12 blur-2xl pointer-events-none" />
                  
                  <div className="flex items-start justify-between relative z-10">
                    <div>
                      <div className="text-[10px] font-black text-emerald-400 mb-2 uppercase tracking-[0.2em]">{language === 'hi' ? 'जांच परिणाम (Result)' : 'Diagnosis Result'}</div>
                      <h4 className="text-3xl font-black text-white tracking-tight">{language === 'hi' ? result.disease : result.disease.split(' (')[0]}</h4>
                    </div>
                    <div className="bg-emerald-500/20 text-emerald-400 px-5 py-2 rounded-xl text-[10px] font-black border border-emerald-500/30 uppercase tracking-widest">
                      {result.confidence}% Match
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white/5 p-6 rounded-[24px] border border-white/5 shadow-inner">
                      <div className="text-[10px] text-emerald-400 mb-2 flex items-center gap-2 font-black uppercase tracking-widest">
                        <AlertTriangle size={12} className={result.severity === 'High' ? 'text-red-400' : 'text-amber-400'} />
                        {language === 'hi' ? 'सीरियसनेस' : 'Severity'}
                      </div>
                      <div className={cn(
                        "text-xl font-black italic",
                        result.severity === 'High' ? 'text-red-400' : 'text-amber-400'
                      )}>{result.severity}</div>
                    </div>
                    <div className="bg-white/5 p-6 rounded-[24px] border border-white/5 shadow-inner">
                      <div className="text-[10px] text-emerald-400 mb-2 flex items-center gap-2 font-black uppercase tracking-widest">
                        <CheckCircle size={12} className="text-emerald-400" />
                        {language === 'hi' ? 'स्थिति' : 'Status'}
                      </div>
                      <div className="text-xl font-black italic text-white">{language === 'hi' ? 'इलाज संभव' : 'Treatable'}</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-[10px] font-black flex items-center justify-between text-emerald-400 uppercase tracking-[0.2em]">
                      <div className="flex items-center gap-3">
                        <Info size={16} />
                        {language === 'hi' ? 'उपचार सलाह (Treatment)' : 'Treatment Advice'}
                      </div>
                      <button 
                        onClick={() => {
                          if (window.speechSynthesis) {
                            window.speechSynthesis.cancel();
                            const text = `जांच परिणाम: ${result.disease}। इसकी गंभीरता ${result.severity} है। उपचार के लिए: ${result.treatment_hi}`;
                            const utterance = new SpeechSynthesisUtterance(text);
                            utterance.lang = 'hi-IN';
                            utterance.rate = 0.9;
                            window.speechSynthesis.speak(utterance);
                          }
                        }}
                        className="flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg border border-emerald-500/20 transition-all text-emerald-400 group/audio"
                      >
                        <Mic size={12} className="group-hover/audio:animate-pulse" />
                        {language === 'hi' ? 'AI रिपोर्ट सुनें' : 'Listen to AI Report'}
                      </button>
                    </div>
                    <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-950/10 p-6 rounded-[24px] border border-emerald-500/20 text-white">
                      <p className="font-black text-xl mb-2 leading-snug">{language === 'hi' ? result.treatment_hi : result.treatment_en}</p>
                      <p className="text-xs text-emerald-100/40 font-bold italic tracking-wide">{language === 'hi' ? result.treatment_en : result.treatment_hi}</p>
                    </div>
                  </div>

                  <a 
                    href="tel:+9118001801551" 
                    className="w-full bg-white/5 text-white py-5 rounded-[24px] font-black flex items-center justify-center gap-4 hover:bg-white/10 transition-all border border-white/10 text-xs uppercase tracking-[0.2em] group"
                  >
                    <Phone size={18} className="text-emerald-400 group-hover:rotate-12 transition-transform" />
                    {language === 'hi' ? 'कृषि विशेषज्ञ से बात करें' : 'Talk to Agri Expert'}
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

