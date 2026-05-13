import React, { useState, useRef } from 'react';
import { Droplets, Thermometer, Wind, Sprout, TrendingUp, Info, BarChart3, CloudRain } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function SoilAdvisor() {
  const { t } = useTranslation();
  const [N, setN] = useState(45);
  const [P, setP] = useState(30);
  const [K, setK] = useState(20);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'uploaded'>('idle');
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloading' | 'downloaded'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadStatus('uploading');
      setTimeout(() => {
        setUploadStatus('uploaded');
        setTimeout(() => setUploadStatus('idle'), 3000);
      }, 2000);
    }
  };

  const handleDownload = () => {
    setDownloadStatus('downloading');
    setTimeout(() => {
      setDownloadStatus('downloaded');
      setTimeout(() => setDownloadStatus('idle'), 3000);
    }, 1500);
  };
  
  const getNitrogenStatus = () => N < 40 ? 'Low' : N > 60 ? 'High' : 'Optimal';
  const getPhosphorusStatus = () => P < 20 ? 'Low' : P > 40 ? 'High' : 'Optimal';
  const getPotassiumStatus = () => K < 15 ? 'Low' : K > 30 ? 'High' : 'Optimal';

  const getRecommendations = () => {
    let recs = [];
    if (N < 40) recs.push("आपकी मिट्टी में नाइट्रोजन की कमी है, 20 किलो/एकड़ यूरिया का छिड़काव करें।");
    if (N > 60) recs.push("नाइट्रोजन का स्तर अधिक है, यूरिया का प्रयोग रोक दें।");
    if (P < 20) recs.push("फॉस्फोरस बढ़ाने के लिए DAP का प्रयोग करें।");
    if (K < 15) recs.push("पोटेशियम की कमी दूर करने के लिए पोटाश डालें।");
    if (recs.length === 0) recs.push("आपकी मिट्टी का NPK संतुलन बहुत अच्छा है।");
    
    recs.push("मिट्टी का pH 6.8 है, जो धान और गेहूं के लिए आदर्श है।");
    recs.push("अगले हफ्ते बारिश की संभावना है, पानी का जमाव न होने दें।");
    return recs;
  };

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 border border-white/5 shadow-2xl relative overflow-hidden group w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 relative z-10">
        <div>
          <h3 className="text-3xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-900/40">
              <Droplets className="text-white" size={28} />
            </div>
            {t('soil')}
          </h3>
          <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.3em] mt-3 ml-2 flex items-center gap-3">
             <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
             मिट्टी परीक्षण और सलाह (Soil Testing & Advice)
          </p>
        </div>
        <input type="file" ref={fileInputRef} className="hidden" onChange={handleUpload} accept="application/pdf,image/*" />
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={uploadStatus !== 'idle'}
          className={`px-8 py-4 rounded-[24px] font-black transition-all text-[10px] uppercase tracking-[0.2em] shadow-xl border border-white/10 ${
            uploadStatus === 'uploaded' ? 'bg-emerald-500 text-white' :
            uploadStatus === 'uploading' ? 'bg-white/10 text-emerald-400 opacity-80' :
            'bg-white/5 text-emerald-400 hover:bg-white/10'
          }`}
        >
          {uploadStatus === 'idle' ? 'नई रिपोर्ट अपलोड करें (Upload Report)' :
           uploadStatus === 'uploading' ? 'अपलोड हो रहा है...' :
           'रिपोर्ट अपलोड सफल ✅'}
        </button>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
         <div className="bg-[#0b1a13]/40 border border-white/5 p-6 rounded-3xl flex flex-col items-center gap-3 shadow-inner">
            <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400">
              <Thermometer size={24} />
            </div>
            <div className="text-center">
              <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mb-1">pH Level</div>
              <div className="text-3xl font-black text-white">6.8</div>
              <div className="text-[10px] font-black text-emerald-500 mt-1 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">Healthy</div>
            </div>
         </div>

         <div className="bg-[#0b1a13]/40 border border-white/5 p-6 rounded-3xl flex flex-col items-center gap-3 shadow-inner">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
              <Droplets size={24} />
            </div>
            <div className="text-center">
              <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mb-1">नमी (Moisture)</div>
              <div className="text-3xl font-black text-white">22%</div>
              <div className="text-[10px] font-black text-amber-500 mt-1 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">Watering Needed</div>
            </div>
         </div>

         <div className="bg-[#0b1a13]/40 border border-white/5 p-6 rounded-3xl flex flex-col gap-4 col-span-2 shadow-inner">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center text-green-400">
                <Sprout size={20} />
              </div>
              <div className="text-white font-black text-lg uppercase tracking-tight">NPK Level Simulator</div>
            </div>
            
            <div className="space-y-4">
              {/* Nitrogen */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-emerald-400">Nitrogen (N)</span>
                  <span className="text-white">{N} kg/ha <span className="text-emerald-500/50">({getNitrogenStatus()})</span></span>
                </div>
                <input type="range" min="0" max="100" value={N} onChange={e => setN(Number(e.target.value))} className="w-full accent-emerald-500" />
              </div>
              {/* Phosphorus */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-amber-400">Phosphorus (P)</span>
                  <span className="text-white">{P} kg/ha <span className="text-amber-500/50">({getPhosphorusStatus()})</span></span>
                </div>
                <input type="range" min="0" max="80" value={P} onChange={e => setP(Number(e.target.value))} className="w-full accent-amber-500" />
              </div>
              {/* Potassium */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-purple-400">Potassium (K)</span>
                  <span className="text-white">{K} kg/ha <span className="text-purple-500/50">({getPotassiumStatus()})</span></span>
                </div>
                <input type="range" min="0" max="60" value={K} onChange={e => setK(Number(e.target.value))} className="w-full accent-purple-500" />
              </div>
            </div>
         </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h4 className="font-black text-2xl flex items-center gap-3 text-white uppercase tracking-tight mb-6">
             <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
               <Sprout className="text-emerald-400" size={20} />
             </div>
             फसल अनुशंसा
          </h4>
          <div className="space-y-4">
            <div className="flex items-center gap-5 bg-white/5 p-5 rounded-[24px] border border-white/10 shadow-xl hover:bg-white/10 transition-all cursor-pointer">
               <div className="w-16 h-16 bg-amber-500/20 rounded-[20px] flex items-center justify-center font-black text-amber-400 text-2xl border border-amber-500/30">W</div>
               <div className="flex-1">
                  <div className="font-black text-xl text-white tracking-tight">गेहूं (Wheat)</div>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-1">सिफारिश: बहुत अच्छी (Excellent)</p>
               </div>
               <div className="text-right">
                  <div className="text-xl font-black text-[#86efac] italic">₹45k/Acre</div>
                  <div className="text-[10px] text-white/50 font-black uppercase tracking-widest mt-1">संभावित लाभ</div>
               </div>
            </div>
            <div className="flex items-center gap-5 bg-white/5 p-5 rounded-[24px] border border-white/10 shadow-xl opacity-70 hover:opacity-100 hover:bg-white/10 transition-all cursor-pointer">
               <div className="w-16 h-16 bg-emerald-500/20 rounded-[20px] flex items-center justify-center font-black text-emerald-400 text-2xl border border-emerald-500/30">M</div>
               <div className="flex-1">
                  <div className="font-black text-xl text-white tracking-tight">सरसों (Mustard)</div>
                  <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest mt-1">सिफारिश: मध्यम (Medium)</p>
               </div>
               <div className="text-right">
                  <div className="text-xl font-black text-[#86efac] italic">₹32k/Acre</div>
                  <div className="text-[10px] text-white/50 font-black uppercase tracking-widest mt-1">संभावित लाभ</div>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-b from-[#0b291d] to-[#04110b] rounded-[40px] p-8 border border-white/10 relative overflow-hidden shadow-2xl">
           <CloudRain className="absolute -bottom-10 -right-10 text-emerald-500/5 w-48 h-48" />
           <div className="relative z-10">
              <h4 className="font-black text-2xl flex items-center gap-3 mb-6 text-white uppercase tracking-tight">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/40 border border-emerald-500/30">
                  <Info className="text-emerald-400" size={24} />
                </div>
                AI विशेष सलाह
              </h4>
              <ul className="space-y-4">
                 <AnimatePresence mode="popLayout">
                   {getRecommendations().map((rec, idx) => (
                     <motion.li 
                       key={idx}
                       initial={{ opacity: 0, x: -20 }}
                       animate={{ opacity: 1, x: 0 }}
                       exit={{ opacity: 0, x: 20 }}
                       className="flex gap-3"
                     >
                       <div className="w-6 h-6 bg-emerald-500 text-emerald-950 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-black shadow-[0_0_10px_rgba(16,185,129,0.5)]">{idx + 1}</div>
                       <p className="text-white/80 font-bold text-sm leading-relaxed" dangerouslySetInnerHTML={{__html: rec.replace(/नाइट्रोजन|यूरिया|DAP|पोटाश/g, match => `<b class="text-emerald-400">${match}</b>`)}} />
                     </motion.li>
                   ))}
                 </AnimatePresence>
              </ul>
              <button 
                onClick={handleDownload}
                disabled={downloadStatus !== 'idle'}
                className={`mt-8 w-full py-5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] shadow-[0_15px_30px_-5px_rgba(134,239,172,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(134,239,172,0.6)] hover:-translate-y-1 transition-all border-t border-white/40 ${
                  downloadStatus === 'downloaded' ? 'bg-emerald-500 text-white' :
                  downloadStatus === 'downloading' ? 'bg-emerald-300 text-emerald-950 opacity-80' :
                  'bg-[#86efac] text-emerald-950'
                }`}
              >
                {downloadStatus === 'idle' ? 'पूरी रिपोर्ट डाउनलोड करें (DOWLOAD PDF)' :
                 downloadStatus === 'downloading' ? 'तैयार किया जा रहा है...' :
                 'डाउनलोड शुरू हुआ ✅'}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
