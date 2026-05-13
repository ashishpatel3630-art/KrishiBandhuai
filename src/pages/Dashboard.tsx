import React, { useLayoutEffect, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WeatherWidget from '../components/WeatherWidget';
import MandiPrices from '../components/MandiPrices';
import DiseaseDetector from '../components/DiseaseDetector';
import VoiceAssistant from '../components/VoiceAssistant';
import SoilCore3D from '../components/SoilCore3D';
import SimulatedVideo from '../components/SimulatedVideo';
import DashboardVideo from '../components/DashboardVideo';
import SoilAdvisor from '../components/SoilAdvisor';
import DroneServices from '../components/DroneServices';
import FarmHeatmap from '../components/FarmHeatmap';
import CropCalendar from '../components/CropCalendar';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { Bell, CloudSun, AlertTriangle, TrendingUp, Info, Sprout, Mic } from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

export default function Dashboard() {
  const { t } = useTranslation();
  const { language } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isIrrigating, setIsIrrigating] = React.useState(false);
  const [moisture, setMoisture] = React.useState(22);

  useEffect(() => {
    if (isIrrigating) {
      const interval = setInterval(() => {
        setMoisture(prev => prev >= 85 ? 85 : prev + 2);
      }, 200);
      return () => clearInterval(interval);
    } else {
      const interval = setInterval(() => {
        setMoisture(prev => prev > 22 ? prev - 1 : 22);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isIrrigating]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animations for all sections
      gsap.from(".animate-reveal", {
        scrollTrigger: {
          trigger: ".animate-reveal",
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: "power4.out"
      });

      // Smooth scroll effect for the main container
      gsap.to(".scroll-parallax", {
        scrollTrigger: {
          trigger: ".scroll-parallax",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        },
        y: -30,
        ease: "none"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="space-y-8 pb-10 min-h-screen bg-[#04110b] -mx-4 -mt-4 px-4 pt-4 md:-mx-8 md:-mt-8 md:px-8 md:pt-8 text-white">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-reveal">
        <div>
          <h2 className="text-4xl font-black text-white flex items-center gap-3">
             {language === 'hi' ? 'नमस्ते किसान भाई,' : 'Hello Farmer,'}
             <motion.span 
              animate={{ rotate: [0, 20, 0] }} 
              transition={{ repeat: Infinity, duration: 2 }}
             >
              👋
             </motion.span>
          </h2>
          <p className="text-emerald-400 font-black tracking-[0.2em] uppercase text-[10px] mt-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            Bhopal, Madhya Pradesh • Live Updates
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="lg:flex p-4 bg-red-500/10 text-red-400 rounded-2xl border border-red-500/20 animate-pulse font-black text-xs gap-3 items-center uppercase tracking-widest shadow-lg shadow-red-500/10">
            <AlertTriangle size={18} />
            {language === 'hi' ? 'भारी बारिश की चेतावनी!' : 'Heavy Rain Warning!'}
          </div>
        </div>
      </header>
      {/* Main Dashboard Live Feed */}
      <div className="animate-reveal">
        <DashboardVideo />
      </div>
      {/* Video Demo Section */}
      <div className="animate-reveal">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
          <SimulatedVideo />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-reveal">
        <SummaryCard 
          className="animate-card"
          icon={CloudSun} 
          label={language === 'hi' ? "मौसम (Weather)" : "Weather"}
          value={language === 'hi' ? "32°C धूप" : "32°C Sunny"}
          detail={language === 'hi' ? "सिंचाई के लिए सही" : "Good for irrigation"}
          color="bg-gradient-to-br from-amber-400 to-orange-600"
        />
        <SummaryCard 
          className="animate-card"
          icon={TrendingUp} 
          label={language === 'hi' ? "मंडी भाव (Market)" : "Market Price"}
          value={language === 'hi' ? "₹2450/क्विं." : "₹2450/Quintal"}
          detail={language === 'hi' ? "+₹50 की वृद्धि" : "+₹50 Increase"}
          color="bg-gradient-to-br from-emerald-400 to-emerald-800"
        />
        <SummaryCard 
          className="animate-card"
          icon={Bell} 
          label={language === 'hi' ? "नोटिफिकेशन" : "Notifications"}
          value={language === 'hi' ? "2 नए अलर्ट" : "2 New Alerts"}
          detail={language === 'hi' ? "देखें और ध्यान दें" : "View & Take Action"}
          color="bg-gradient-to-br from-blue-400 to-indigo-800"
        />
        <SummaryCard 
          className="animate-card"
          icon={Info} 
          label={language === 'hi' ? "फसल सेहत" : "Crop Health"}
          value={language === 'hi' ? "बहुत अच्छी" : "Excellent"}
          detail={language === 'hi' ? "कोई रोग नहीं मिला" : "No diseases detected"}
          color="bg-gradient-to-br from-emerald-500 to-green-950"
        />
      </div>

      <div className="flex flex-col gap-10">
        <div className="animate-reveal">
          <WeatherWidget />
        </div>
        
        <div className="animate-reveal">
          <DiseaseDetector />
        </div>

        <div className="animate-reveal">
            <MandiPrices />
        </div>

        <div className="animate-reveal">
          <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500/0 via-amber-500 to-amber-500/0" />
             <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all pointer-events-none" />
             
             <h3 className="text-2xl font-black mb-8 flex items-center gap-5 text-white uppercase tracking-tight">
                <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center shadow-2xl shadow-amber-900/40">
                    <AlertTriangle className="text-amber-500" size={32} />
                </div>
                {language === 'hi' ? 'सिंचाई अलर्ट (Irrigation)' : 'Irrigation Alert'}
             </h3>
             <div className="p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-[40px] shadow-inner relative overflow-hidden">
                <p className="text-xl text-emerald-100 font-bold leading-relaxed mb-10">
                  {language === 'hi' ? (
                    <>मिट्टी की नमी <span className="text-amber-400 font-black decoration-amber-500/30 underline underline-offset-8 italic">{moisture}%</span> है। आपके खेत के उत्तर-पश्चिमी भाग में <span className="text-white bg-emerald-500/30 px-4 py-1.5 rounded-xl border border-emerald-500/30">तुरंत सिंचाई</span> की आवश्यकता है।</>
                  ) : (
                    <>Soil moisture is at <span className="text-amber-400 font-black decoration-amber-500/30 underline underline-offset-8 italic">{moisture}%</span>. The North-Western part of your field requires <span className="text-white bg-emerald-500/30 px-4 py-1.5 rounded-xl border border-emerald-500/30">immediate irrigation</span>.</>
                  )}
                </p>
                <div className="flex flex-col md:flex-row gap-5">
                   <button onClick={() => setIsIrrigating(true)} className="flex-1 py-6 bg-[#86efac] text-emerald-950 rounded-[28px] text-xs font-black shadow-[0_20px_40px_-5px_rgba(134,239,172,0.4)] hover:shadow-[0_25px_50px_-5px_rgba(134,239,172,0.6)] hover:-translate-y-1.5 transition-all uppercase tracking-[0.2em] border-t border-white/40">
                     {isIrrigating ? (language === 'hi' ? "सिंचाई हो रही है..." : "Irrigating...") : (language === 'hi' ? "चालू करें (Start Drip)" : "Start Drip Irrigation")}
                   </button>
                   <button onClick={() => setIsIrrigating(false)} className="flex-1 py-6 bg-white/5 text-emerald-400 border border-white/10 rounded-[28px] text-xs font-black hover:bg-white/10 transition-all uppercase tracking-[0.2em]">
                     {language === 'hi' ? "बंद करें (Stop)" : "Stop Irrigation"}
                   </button>
                </div>
             </div>
          </div>
        </div>

        <div className="animate-reveal">
          <div className="bg-gradient-to-b from-[#0b291d] to-[#04110b] text-white rounded-[48px] p-10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] relative overflow-hidden group border border-white/5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/10 rounded-full -mr-32 -mt-32 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-900/20 rounded-full -ml-16 -mb-16 blur-[100px] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col gap-12">
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[24px] bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-2xl shadow-emerald-950/50">
                        <Mic className="text-emerald-400" size={32} />
                    </div>
                    <div>
                        <h3 className="text-4xl font-black bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent italic tracking-tighter">कृषि बंधु AI</h3>
                        <p className="text-[10px] uppercase tracking-[0.3em] font-black opacity-40 mt-1">Smart Voice Assistant</p>
                    </div>
                </div>
                <VoiceAssistant />
              </div>

              <div className="flex-1 space-y-8">
                <div className="px-4">
                  <h3 className="text-3xl font-black text-white flex items-center gap-4 uppercase tracking-tight">
                      <div className="w-14 h-14 bg-emerald-800/50 rounded-2xl shadow-2xl flex items-center justify-center border border-emerald-700/50">
                          <Sprout className="text-emerald-300" size={28} />
                      </div>
                      {language === 'hi' ? 'मिट्टी की स्थिति' : 'Soil Condition'}
                      <span className="text-[10px] font-black text-white bg-emerald-500 px-4 py-2 rounded-xl uppercase tracking-widest shadow-2xl shadow-emerald-500/30">Live Sensor Data</span>
                  </h3>
                  <p className="text-sm font-bold text-emerald-400 uppercase tracking-[0.2em] mt-4 ml-2 opacity-50">Deep Root Analysis Probe</p>
                </div>
                <SoilCore3D isIrrigating={isIrrigating} moisture={moisture} />
              </div>
            </div>
          </div>
        </div>

        <div className="animate-reveal">
           <SoilAdvisor />
        </div>
        
        <div className="animate-reveal">
           <DroneServices />
        </div>
        
        <div className="animate-reveal grid lg:grid-cols-2 gap-10">
           <FarmHeatmap />
           <CropCalendar />
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, detail, color, className }: any) {
  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      className={cn("bg-[#0b1a13]/40 backdrop-blur-3xl p-8 rounded-[40px] border border-white/5 shadow-2xl hover:bg-[#0b1a13]/60 transition-all cursor-pointer group", className)}
    >
      <div className="flex items-center gap-6 mb-6">
        <div className={cn("w-14 h-14 rounded-2xl text-white shadow-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-6", color)}>
          <Icon size={28} />
        </div>
        <div>
          <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-1">{label}</div>
          <div className="text-2xl font-black text-white italic tracking-tight">{value}</div>
        </div>
      </div>
      <div className="px-4 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black text-emerald-400 uppercase tracking-widest inline-block">
        {detail}
      </div>
    </motion.div>
  );
}

