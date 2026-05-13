import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Leaf, Droplets, Target, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { useStore } from '../store';
import { useTranslation } from 'react-i18next';

export default function RewardsDashboard() {
  const { t } = useTranslation();
  const { krishiPoints } = useStore();

  const milestones = [
    { points: 500, title: 'Seed Subsidy (10%)', icon: Leaf, unlocked: krishiPoints >= 500 },
    { points: 1000, title: 'Free Soil Test', icon: Target, unlocked: krishiPoints >= 1000 },
    { points: 2500, title: 'Premium Drone Scan', icon: ShieldCheck, unlocked: krishiPoints >= 2500 },
  ];

  const recentActivity = [
    { action: 'Organic Disease Treatment', points: '+50', date: 'Today' },
    { action: 'Water Saved (IoT Pump)', points: '+20', date: 'Yesterday' },
    { action: 'Community Help (Chaupal)', points: '+15', date: '3 Days Ago' },
  ];

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 w-full border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.1)] relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-[80px] pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative z-10 mb-12">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.3)] border border-yellow-400/50 relative">
            <Trophy className="text-white drop-shadow-md" size={40} />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-2 border-[#0b1a13] flex items-center justify-center text-[10px] font-black text-white animate-pulse">
              1
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
              Krishi Rewards
            </h2>
            <p className="text-emerald-400/80 font-bold uppercase tracking-widest text-[10px] mt-2">
              Sustainable Farming Leaderboard
            </p>
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/10 text-center min-w-[200px]">
          <div className="text-sm font-black text-white/50 uppercase tracking-widest mb-1">Total Points</div>
          <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500 drop-shadow-sm">
            {krishiPoints}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 relative z-10">
        <div className="space-y-6">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <Star className="text-yellow-400" size={20} />
            Milestones & Rewards
          </h3>
          <div className="space-y-4">
            {milestones.map((m, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-4 rounded-2xl border flex items-center justify-between ${
                  m.unlocked 
                    ? 'bg-emerald-500/10 border-emerald-500/30' 
                    : 'bg-black/20 border-white/5 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    m.unlocked ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-white/5 text-white/30'
                  }`}>
                    <m.icon size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-white">{m.title}</div>
                    <div className="text-xs font-black uppercase tracking-widest text-white/40 mt-1">{m.points} PTS REQUIRED</div>
                  </div>
                </div>
                {m.unlocked ? (
                  <button className="px-4 py-2 bg-emerald-500 text-emerald-950 font-black text-[10px] uppercase tracking-widest rounded-lg shadow-lg hover:bg-emerald-400 transition-colors">
                    Redeem
                  </button>
                ) : (
                  <div className="text-xs font-black text-white/20 uppercase">Locked</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-black text-white flex items-center gap-2">
            <Droplets className="text-blue-400" size={20} />
            Recent Impact
          </h3>
          <div className="bg-black/20 rounded-3xl border border-white/5 p-6 space-y-6">
            {recentActivity.map((act, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white/90">{act.action}</div>
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-widest mt-1">{act.date}</div>
                </div>
                <div className="text-emerald-400 font-black bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  {act.points}
                </div>
              </div>
            ))}
            
            <button className="w-full py-4 mt-4 border border-white/10 rounded-xl text-xs font-black text-white/50 uppercase tracking-widest hover:bg-white/5 hover:text-white transition-colors flex items-center justify-center gap-2">
              View Leaderboard <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
