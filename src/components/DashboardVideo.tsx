import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';

export default function DashboardVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log("Auto-play blocked", err));
    }
  }, []);

  return (
    <div className="relative w-full aspect-[21/9] md:aspect-[3/1] rounded-[48px] overflow-hidden bg-[#04110b] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] border border-white/10 group">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-60 transition-transform duration-[2000ms] group-hover:scale-105"
        src="https://assets.mixkit.co/videos/preview/mixkit-indian-farmer-using-mobile-phone-in-agricultural-field-34139-large.mp4"
      />
      
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#04110b] via-transparent to-transparent opacity-80" />
      <div className="absolute inset-0 bg-emerald-950/20 mix-blend-overlay" />

      {/* Content Overlay */}
      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, delay: 0.5 }}
           className="max-w-2xl space-y-4"
        >
          <div className="flex items-center gap-3 px-4 py-1.5 bg-emerald-500/20 backdrop-blur-xl border border-emerald-500/30 rounded-xl w-fit">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
             <span className="text-emerald-400 font-black text-[10px] uppercase tracking-[0.2em]">Live Field Sync</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none italic">
             खेत की <span className="text-emerald-400">हर हलचल</span> पर नज़र
          </h1>
          <p className="text-white/60 font-bold text-sm md:text-lg max-w-lg leading-relaxed">
             अब किसान भाई कहीं से भी अपने खेत की सेहत, नमी और मंडी के भाव देख सकते हैं। डिजिटल खेती, खुशहाल किसान।
          </p>
          <div className="flex items-center gap-6 pt-4">
             <button className="px-8 py-4 bg-emerald-500 text-emerald-950 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all">
                मंडी भाव देखें
             </button>
             <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#04110b] bg-emerald-800 flex items-center justify-center text-[10px] font-black text-white">
                      K{i}
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-[#04110b] bg-white/10 backdrop-blur-md flex items-center justify-center text-[10px] font-black text-white">
                    +1k
                </div>
             </div>
             <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">किसान जुड़ रहे हैं</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative HUD */}
      <div className="absolute top-8 right-8 flex flex-col items-end gap-2 opacity-40 pointer-events-none">
          <div className="text-[10px] font-black text-white uppercase tracking-widest">Network Stats</div>
          <div className="flex gap-1 items-end h-4">
             {[30, 60, 45, 90, 20].map((h, i) => (
                <div key={i} className="w-1 bg-emerald-400" style={{ height: `${h}%` }} />
             ))}
          </div>
      </div>
    </div>
  );
}
