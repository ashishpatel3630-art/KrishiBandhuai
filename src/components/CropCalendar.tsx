import React from 'react';
import { Calendar as CalendarIcon, CheckCircle2, CircleDashed, Sprout, Tractor, Droplets, Scissors } from 'lucide-react';
import { motion } from 'motion/react';

const stages = [
  { id: 1, title: 'Sowing (बुवाई)', date: '15 Oct', icon: Tractor, status: 'completed' },
  { id: 2, title: 'Germination (अंकुरण)', date: '25 Oct', icon: Sprout, status: 'completed' },
  { id: 3, title: '1st Irrigation (पहली सिंचाई)', date: '15 Nov', icon: Droplets, status: 'active' },
  { id: 4, title: 'Flowering (फूल आना)', date: '15 Jan', icon: Sprout, status: 'upcoming' },
  { id: 5, title: 'Harvesting (कटाई)', date: '10 Apr', icon: Scissors, status: 'upcoming' },
];

export default function CropCalendar() {
  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 border border-white/5 shadow-2xl relative overflow-hidden group w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 relative z-10">
        <div>
          <h3 className="text-3xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-orange-900/40">
              <CalendarIcon className="text-white" size={28} />
            </div>
            Crop Calendar
          </h3>
          <p className="text-[10px] text-orange-400 font-black uppercase tracking-[0.3em] mt-3 ml-2 flex items-center gap-3">
             <span className="w-2 h-2 bg-orange-500 rounded-full" />
             Wheat (Sharbati) Lifecycle
          </p>
        </div>
      </div>

      <div className="relative pt-10 pb-5 overflow-x-auto custom-scrollbar hide-scrollbar">
        <div className="flex min-w-max px-4">
          {stages.map((stage, index) => {
             const Icon = stage.icon;
             return (
               <div key={stage.id} className="flex flex-col items-center relative group/stage w-40">
                 {/* Connecting Line */}
                 {index !== stages.length - 1 && (
                   <div className={`absolute top-6 left-[50%] w-full h-1 ${stage.status === 'completed' ? 'bg-emerald-500' : 'bg-white/10'}`} />
                 )}
                 
                 {/* Icon Node */}
                 <motion.div 
                   whileHover={{ scale: 1.1 }}
                   className={`w-12 h-12 rounded-2xl flex items-center justify-center relative z-10 mb-4 transition-colors ${
                     stage.status === 'completed' ? 'bg-emerald-500 text-emerald-950 shadow-[0_0_15px_rgba(16,185,129,0.5)]' :
                     stage.status === 'active' ? 'bg-orange-500 text-orange-950 shadow-[0_0_20px_rgba(249,115,22,0.6)] animate-pulse' :
                     'bg-white/10 text-white/40 border border-white/10'
                   }`}
                 >
                   <Icon size={20} />
                 </motion.div>
                 
                 {/* Text Info */}
                 <div className="text-center">
                    <h5 className={`font-black text-sm mb-1 ${stage.status === 'upcoming' ? 'text-white/50' : 'text-white'}`}>{stage.title}</h5>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${
                      stage.status === 'completed' ? 'text-emerald-400' :
                      stage.status === 'active' ? 'text-orange-400' :
                      'text-white/30'
                    }`}>{stage.date}</p>
                 </div>

                 {/* Status Indicator */}
                 <div className="mt-3">
                    {stage.status === 'completed' ? <CheckCircle2 size={16} className="text-emerald-500" /> :
                     stage.status === 'active' ? <div className="w-4 h-4 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" /> :
                     <CircleDashed size={16} className="text-white/20" />}
                 </div>
               </div>
             );
          })}
        </div>
      </div>
    </div>
  );
}
