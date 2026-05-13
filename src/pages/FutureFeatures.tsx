import React, { useState } from 'react';
import { Rocket, Shield, Plane, Wallet, Users, Layout, Zap, Smartphone, X, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

const futureFeatures = [
  { 
    icon: Zap, 
    title: 'IoT सिंचाई प्रणाली', 
    desc: 'बिना खेत जाए मोबाइल से इंजन चालू करें।', 
    color: 'bg-emerald-600',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-water-splashing-from-a-sprinkler-22285-large.mp4',
    fakeData: [
      { label: 'मृदा नमी (Soil Moisture)', value: '32% (Low)' },
      { label: 'मोटर स्थिति', value: 'OFF (बंद)' },
      { label: 'अनुमानित सिंचाई समय', value: '45 mins' }
    ]
  },
  { 
    icon: Shield, 
    title: 'रोबोटिक हार्वेस्टिंग', 
    desc: 'AI रोबोट्स द्वारा बिना नुकसान के फसलों की कटाई।', 
    color: 'bg-emerald-800',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-tractor-harvesting-a-wheat-field-4293-large.mp4',
    fakeData: [
      { label: 'कुल कटाई (Harvested)', value: '2.5 Tons' },
      { label: 'फसल की गुणवत्ता', value: 'A+ Grade (95%)' },
      { label: 'अगला पथ (Next Path)', value: 'Sector-B' }
    ]
  },
  { 
    icon: Shield, 
    title: 'सरकारी योजनाएं', 
    desc: 'आपके लिए सही सब्सिडी और लोन का सुझाव।', 
    color: 'bg-primary',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-indian-farmer-using-mobile-phone-in-agricultural-field-34139-large.mp4',
    fakeData: [
      { label: 'PM किसान सम्मान निधि', value: 'सक्रिय (Active)' },
      { label: 'बीज सब्सिडी', value: '₹15,000 स्वीकृत' },
      { label: 'नई योजनाएं (New)', value: '3 Matching' }
    ]
  },
  { 
    icon: Wallet, 
    title: 'स्मार्ट फाइनेंस', 
    desc: 'खेती के लिए 2 मिनट में बिना कागजी कार्रवाई लोन।', 
    color: 'bg-emerald-700',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-a-laptop-at-home-5047-large.mp4',
    fakeData: [
      { label: 'प्री-अप्रूव्ड लोन', value: '₹50,000' },
      { label: 'ब्याज दर (Interest Rate)', value: '4% (KCC)' },
      { label: 'क्रेडिट स्कोर', value: '780 (Excellent)' }
    ]
  },
  { 
    icon: Users, 
    title: 'किसान चौपाल', 
    desc: 'दूसरे किसानों से सीधे संपर्क और सलाह।', 
    color: 'bg-emerald-900',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-using-a-smartphone-4166-large.mp4',
    fakeData: [
      { label: 'ऑनलाइन किसान', value: '1,240+' },
      { label: 'टॉपिक', value: 'रबी फसल की तैयारी' },
      { label: 'विशेषज्ञ ऑनलाइन', value: '3 Experts' }
    ]
  },
  { 
    icon: Smartphone, 
    title: 'ऑफलाइन मोड', 
    desc: 'बिना इंटरनेट के भी AI से सवाल पूछें।', 
    color: 'bg-emerald-500',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-indian-farmer-using-mobile-phone-in-agricultural-field-34139-large.mp4',
    fakeData: [
      { label: 'सिंक स्थिति', value: 'Last Synced: 2h ago' },
      { label: 'ऑफलाइन डेटाबेस', value: '45 MB Loaded' },
      { label: 'लोकल AI मॉडल', value: 'Active' }
    ]
  },
];

export default function FutureFeatures() {
  const { t } = useTranslation();
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const handleFeedback = () => {
    const feedback = window.prompt("अपना सुझाव यहाँ लिखें:");
    if (feedback) {
      setFeedbackStatus('sending');
      setTimeout(() => {
        setFeedbackStatus('sent');
        setTimeout(() => setFeedbackStatus('idle'), 3000);
      }, 1500);
    }
  };

  return (
    <div className="space-y-12 pb-20">
       <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full font-black text-[10px] uppercase tracking-widest">
             <Rocket size={14} />
             {t('future')}
          </div>
          <h2 className="text-4xl font-black text-white">कृषि की नई क्रांति</h2>
          <p className="text-emerald-100/70 text-lg leading-relaxed font-bold">
             हमारा लक्ष्य सिर्फ सलाह देना नहीं, बल्कि खेती को पूरी तरह डिजिटल और मुनाफे वाली बनाना है। ये फीचर अगले कुछ महीनों में जुड़ने वाले हैं।
          </p>
       </div>

       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {futureFeatures.map((f, i) => (
             <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedFeature(i)}
              className="bg-[#0b1a13]/60 backdrop-blur-3xl p-8 rounded-[40px] group border border-white/5 hover:border-emerald-500/50 hover:bg-white/5 transition-all shadow-2xl relative overflow-hidden cursor-pointer"
             >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />
                <div className={`${f.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform relative z-10 border-t border-white/20`}>
                   <f.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-white mb-3 relative z-10">{f.title}</h3>
                <p className="text-emerald-100/70 font-bold leading-relaxed mb-6 relative z-10">{f.desc}</p>
                <div className="inline-flex items-center gap-2 text-[10px] font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full uppercase tracking-widest relative z-10">
                   {t('coming_soon')}
                </div>
             </motion.div>
          ))}
       </div>

       <div className="bg-[#0b1a13]/60 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full -ml-32 -mt-32 blur-[60px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
          <h3 className="text-3xl font-black text-white mb-4 relative z-10">क्या आपका कोई सुझाव है?</h3>
          <p className="text-emerald-100/70 mb-10 max-w-xl mx-auto font-bold relative z-10">हमें बताएं कि कृषि बंधु में और क्या जोड़ा जाए जिससे आपका काम और आसान हो सके!</p>
          <button 
             onClick={handleFeedback}
             disabled={feedbackStatus !== 'idle'}
             className={`relative z-10 px-10 py-5 font-black rounded-[24px] shadow-[0_15px_30px_-5px_rgba(134,239,172,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(134,239,172,0.6)] hover:-translate-y-1 transition-all uppercase tracking-[0.2em] text-[10px] border-t border-white/40 ${
               feedbackStatus === 'sent' ? 'bg-emerald-500 text-white' : 
               feedbackStatus === 'sending' ? 'bg-emerald-300 text-emerald-950 opacity-80' : 
               'bg-[#86efac] text-emerald-950'
             }`}
          >
             {feedbackStatus === 'idle' ? 'सुझाव भेजें (Send Feedback)' : 
              feedbackStatus === 'sending' ? 'भेजा जा रहा है...' : 
              'सुझाव भेजा गया! ✅'}
          </button>
       </div>

       <AnimatePresence>
         {selectedFeature !== null && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
           >
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="bg-[#0b1a13] border border-white/10 rounded-[40px] w-full max-w-4xl overflow-hidden relative shadow-2xl"
             >
               <button 
                 onClick={() => setSelectedFeature(null)}
                 className="absolute top-6 right-6 z-20 w-12 h-12 bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors border border-white/10"
               >
                 <X size={24} />
               </button>
               
               <div className="aspect-video w-full bg-black relative group">
                 <video
                   autoPlay
                   loop
                   muted
                   playsInline
                   className="w-full h-full object-cover opacity-60 mix-blend-screen"
                   src={futureFeatures[selectedFeature].video}
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a13] via-[#0b1a13]/20 to-transparent" />
                 
                 <div className="absolute bottom-6 left-6 right-6 z-20 hidden md:block">
                    <div className="grid grid-cols-3 gap-4">
                      {futureFeatures[selectedFeature].fakeData.map((data, idx) => (
                        <div key={idx} className="bg-emerald-950/60 backdrop-blur-md p-4 rounded-2xl border border-emerald-500/20 shadow-lg">
                           <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mb-1">{data.label}</div>
                           <div className="text-white font-black text-lg">{data.value}</div>
                        </div>
                      ))}
                    </div>
                 </div>

                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-24 h-24 bg-emerald-500/20 backdrop-blur-md rounded-full flex items-center justify-center border border-emerald-500/50 group-hover:scale-110 group-hover:bg-emerald-500/30 transition-all cursor-pointer shadow-[0_0_50px_rgba(16,185,129,0.3)] pointer-events-auto">
                      <Play size={40} className="text-emerald-400 ml-2" />
                    </div>
                 </div>
               </div>

               <div className="p-8 md:p-12 text-center relative -mt-24 z-10">
                 <div className={`${futureFeatures[selectedFeature].color} w-24 h-24 rounded-3xl flex items-center justify-center text-white shadow-2xl border-4 border-[#0b1a13] mx-auto mb-8 relative group-hover:-translate-y-2 transition-transform`}>
                   {React.createElement(futureFeatures[selectedFeature].icon, { size: 40 })}
                 </div>
                 <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full font-black text-[10px] uppercase tracking-[0.2em] mb-6 shadow-inner">
                    <Rocket size={14} className="animate-bounce" /> Live Demo Preview
                 </div>
                 <h3 className="text-4xl font-black text-white mb-6 tracking-tight">{futureFeatures[selectedFeature].title}</h3>
                 <p className="text-emerald-100/70 text-lg font-bold max-w-2xl mx-auto leading-relaxed">
                   {futureFeatures[selectedFeature].desc} 
                 </p>
                 <p className="text-sm font-bold text-white/30 italic mt-8 border-t border-white/5 pt-8 max-w-lg mx-auto">
                   * यह फीचर वर्तमान में डेवलपमेंट में है। जब यह लाइव होगा, तो यह बिल्कुल इसी तरह काम करेगा जैसा वीडियो में दिखाया गया है।
                 </p>
               </div>
             </motion.div>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  );
}
