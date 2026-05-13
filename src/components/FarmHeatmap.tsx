import React, { useState, useEffect } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'motion/react';
import { Map, Activity, Zap } from 'lucide-react';

const radarData = [
  { subject: 'Nitrogen (N)', A: 120, fullMark: 150 },
  { subject: 'Phosphorus (P)', A: 98, fullMark: 150 },
  { subject: 'Potassium (K)', A: 86, fullMark: 150 },
  { subject: 'Moisture', A: 99, fullMark: 150 },
  { subject: 'pH Level', A: 85, fullMark: 150 },
  { subject: 'Organic', A: 65, fullMark: 150 },
];

export default function FarmHeatmap() {
  const [data, setData] = useState(radarData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => prev.map(item => ({
        ...item,
        A: Math.min(150, Math.max(0, item.A + (Math.random() * 10 - 5)))
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 border border-white/5 shadow-2xl relative overflow-hidden group w-full">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-purple-500/10 transition-all pointer-events-none" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 relative z-10">
        <div>
          <h3 className="text-3xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-900/40">
              <Activity className="text-white" size={28} />
            </div>
            Farm Health Radar
          </h3>
          <p className="text-[10px] text-purple-400 font-black uppercase tracking-[0.3em] mt-3 ml-2 flex items-center gap-3">
             <span className="w-2 h-2 bg-purple-500 rounded-full animate-ping" />
             Live Multi-Sensor Analysis
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-center">
        <div className="w-full lg:w-1/2 h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 'bold' }} />
              <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: '#0b1a13' }}
                itemStyle={{ color: '#a855f7', fontWeight: 'bold' }}
              />
              <Radar name="Farm Metrics" dataKey="A" stroke="#a855f7" strokeWidth={3} fill="#a855f7" fillOpacity={0.3} animationDuration={2000} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full lg:w-1/2 space-y-6">
           <div className="bg-white/5 border border-white/10 p-6 rounded-[24px] shadow-inner">
              <h4 className="font-black text-xl text-white mb-2">Zone Analysis</h4>
              <p className="text-sm text-white/70 leading-relaxed font-bold">
                 Your north-western plot shows lower organic matter content compared to the rest of the farm. Consider adding compost or green manure before the next sowing cycle.
              </p>
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-[24px] flex flex-col gap-2">
                 <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                    <Zap size={20} />
                 </div>
                 <div className="text-2xl font-black text-white">92%</div>
                 <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Overall Health</div>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-[24px] flex flex-col gap-2">
                 <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-400">
                    <Map size={20} />
                 </div>
                 <div className="text-2xl font-black text-white">Zone 3</div>
                 <div className="text-[10px] text-amber-400 font-black uppercase tracking-widest">Attention Needed</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
