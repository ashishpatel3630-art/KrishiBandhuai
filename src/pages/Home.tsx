import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, ArrowRight, ShieldCheck, TrendingUp, Mic } from 'lucide-react';
import ThreeFarm from '../components/ThreeFarm';
import SimulatedVideo from '../components/SimulatedVideo';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();
  const [showContent, setShowContent] = React.useState(false);
  const [showVideo, setShowVideo] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center pt-20">
      {/* Three.js Background */}
      <ThreeFarm />

      <AnimatePresence>
        {!showContent && (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 z-[100] bg-emerald-950 flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="space-y-6"
            >
              <div className="w-24 h-24 bg-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 ring-8 ring-white/5">
                <Sprout size={48} className="text-emerald-400" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                कृषि बंधु के साथ<br />
                <span className="text-emerald-400 italic font-medium">खेती का नया भविष्य...</span>
              </h2>
              <div className="w-12 h-1 bg-emerald-400/30 mx-auto rounded-full mt-8 overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 2.5, ease: "linear" }}
                  className="w-full h-full bg-emerald-400"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/10 via-transparent to-[#F0F4F1] z-[1]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_60%)] z-[2]" />
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/5 via-transparent to-sky-400/5 z-[2]" />

      <AnimatePresence>
        {showVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <div className="relative w-full max-w-5xl shadow-2xl">
              <button 
                onClick={() => setShowVideo(false)}
                className="absolute -top-12 right-0 z-10 p-2 text-white hover:text-emerald-400 transition-colors font-black text-xl flex items-center gap-2 cursor-pointer"
              >
                बंँद करें (Close) ✕
              </button>
              <SimulatedVideo />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8"
      >
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, type: 'spring' }}
           className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-950/60 backdrop-blur-md rounded-full border border-white/20 text-white font-bold text-sm lg:text-base animate-float shadow-xl"
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse ring-4 ring-emerald-400/20" />
          कृषि बंधु • आपका सच्चा और आधुनिक डिजिटल साथी
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-6xl md:text-8xl font-black tracking-tight text-white drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
        >
          {t('app_name')}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-3xl font-bold text-white drop-shadow-[0_5px_20px_rgba(0,0,0,0.8)] max-w-4xl mx-auto leading-relaxed"
        >
          भारतीय किसानों के लिए आधुनिक <span className="text-emerald-400">AI समाधान</span>। अब अपनी भाषा में बात करें और खेती को और भी आसान बनाएं।
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-10"
        >
          <Link 
            to="/register"
            className="w-full sm:w-auto px-10 py-5 bg-primary text-white font-black text-xl lg:text-2xl rounded-2xl shadow-[0_20px_50px_rgba(21,128,61,0.4)] hover:shadow-[0_20px_50px_rgba(21,128,61,0.6)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group"
          >
            काम शुरू करें (Get Started)
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
          <button 
            onClick={() => setShowVideo(true)}
            className="w-full sm:w-auto px-10 py-5 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-black text-xl lg:text-2xl rounded-2xl hover:bg-white/20 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
              <div className="w-0 h-0 border-l-[8px] border-l-white border-y-[6px] border-y-transparent ml-1" />
            </div>
            डेमो वीडियो देखें
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ delay: showContent ? 0.5 : 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 mb-20 relative z-20"
        >
           <FeatureBadge icon={ShieldCheck} label="रोग पहचान" />
           <FeatureBadge icon={TrendingUp} label="मंडी भाव" />
           <FeatureBadge icon={Mic} label="AI वॉयस" />
           <FeatureBadge icon={Sprout} label="मिट्टी जांच" />
        </motion.div>
        
        <div className="h-20" />
      </motion.div>

      {/* Decorative birds or particles can be added if needed via GSAP/motion */}
    </div>
  );
}

function FeatureBadge({ icon: Icon, label }: any) {
  return (
    <motion.div 
      whileHover={{ y: -8, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      className="flex flex-col items-center gap-3 p-6 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 text-white shadow-2xl transition-all group"
    >
      <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors shadow-inner">
        <Icon size={28} className="group-hover:text-emerald-400 transition-colors" />
      </div>
      <span className="text-xs lg:text-sm font-black uppercase tracking-widest opacity-80">{label}</span>
    </motion.div>
  );
}
