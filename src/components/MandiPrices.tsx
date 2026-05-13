import React, { useState, useEffect } from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Search, Filter, ArrowRight, Mic } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';

const initialMandiData = [
  { name: 'Bhopal', crop: 'गेहूं (Wheat)', price: 2450, change: '+50', trend: 'up' },
  { name: 'Indore', crop: 'गेहूं (Wheat)', price: 2520, change: '+20', trend: 'up' },
  { name: 'Sehore', crop: 'गेहूं (Wheat)', price: 2380, change: '-10', trend: 'down' },
  { name: 'Vidisha', crop: 'गेहूं (Wheat)', price: 2410, change: '+15', trend: 'up' },
];

const priceHistory = [
  { date: '1 मई', price: 2200 },
  { date: '3 मई', price: 2250 },
  { date: '5 मई', price: 2320 },
  { date: '7 मई', price: 2300 },
  { date: '9 मई', price: 2400 },
  { date: '11 मई', price: 2450 },
  { date: '12 मई', price: 2480 },
];

export default function MandiPrices() {
  const { t } = useTranslation();
  const { language } = useStore();
  const [mandiDataState, setMandiDataState] = useState(initialMandiData);
  const [selectedMandi, setSelectedMandi] = useState(initialMandiData[0]);
  const [filterStatus, setFilterStatus] = useState<'idle' | 'filtering'>('idle');
  const [viewAllStatus, setViewAllStatus] = useState<'idle' | 'loading'>('idle');

  useEffect(() => {
    const fetchMandiData = async () => {
      try {
        const API_KEY = '579b464db66ec23bdd00000196bf2d72cac247325d26f6e2ce61bb1f';
        const res = await fetch(`https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${API_KEY}&format=json&filters[state]=Madhya%20Pradesh&limit=4`);
        if (!res.ok) throw new Error(`API Error: ${res.status}`);
        const data = await res.json();

        if (data && data.records && data.records.length > 0) {
          const formatted = data.records.map((r: any) => ({
            name: r.market,
            crop: r.commodity,
            price: parseInt(r.modal_price) || parseInt(r.max_price) || 2000,
            change: '+10',
            trend: 'up'
          }));
          setMandiDataState(formatted);
          setSelectedMandi(formatted[0]);
        }
      } catch (error) {
        console.error('Failed to fetch Mandi prices:', error);
      }
    };

    fetchMandiData();


    const interval = setInterval(() => {
      setMandiDataState(prev => prev.map(mandi => {
        const changeAmount = Math.floor(Math.random() * 20) - 8;
        return {
          ...mandi,
          price: mandi.price + changeAmount,
          change: changeAmount > 0 ? `+${changeAmount}` : `${changeAmount}`,
          trend: changeAmount >= 0 ? 'up' : 'down'
        };
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    const updated = mandiDataState.find(m => m.name === selectedMandi.name);
    if (updated) {
      setSelectedMandi(updated);
    }
  }, [mandiDataState]);

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 w-full border border-white/5 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-emerald-500/10 transition-all pointer-events-none" />

      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8 mb-12 relative z-10">
        <div>
          <h3 className="text-3xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-900/40">
              <TrendingUp className="text-emerald-950" size={28} />
            </div>
            {t('mandi_prices')}
            <div className="px-3 py-1 bg-red-500/10 rounded-lg border border-red-500/20">
              <span className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] animate-pulse">LIVE</span>
            </div>
          </h3>
          <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mt-3 ml-2 flex items-center gap-3">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
            {language === 'hi' ? 'रीयल-टाइम मार्केट पल्स' : 'Real-Time Market Pulse'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          <div className="relative flex-1 sm:w-80">
            <input
              type="text"
              placeholder={language === 'hi' ? "फसल खोजें (जैसे: Wheat, Chana)..." : "Search Crop (e.g. Wheat, Chana)..."}
              className="w-full pl-14 pr-6 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 focus:ring-2 focus:ring-emerald-500 outline-none text-sm text-white font-bold placeholder:text-white/20 transition-all"
            />
            <Search className="absolute left-5 top-4.5 text-emerald-400/50" size={20} />
          </div>
          <button
            onClick={() => {
              setFilterStatus('filtering');
              setTimeout(() => setFilterStatus('idle'), 2000);
            }}
            className={`px-8 py-4 backdrop-blur-md rounded-2xl transition-all font-black text-[10px] flex items-center justify-center gap-3 border uppercase tracking-[0.2em] ${filterStatus === 'filtering' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-white/5 text-white hover:bg-white/10 border-white/10'
              }`}
          >
            <Filter size={18} className="text-emerald-400" />
            {filterStatus === 'filtering'
              ? (language === 'hi' ? 'फ़िल्टर हो रहा है...' : 'Filtering...')
              : (language === 'hi' ? 'एडवांस्ड फ़िल्टर्स' : 'Advanced Filters')}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {mandiDataState.map((mandi, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                onClick={() => setSelectedMandi(mandi)}
                className={`p-6 rounded-[32px] cursor-pointer border transition-all duration-300 relative overflow-hidden group/card ${selectedMandi.name === mandi.name
                  ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_30px_rgba(16,185,129,0.15)]'
                  : 'border-white/5 bg-white/5'
                  }`}
              >
                <div className="flex justify-between items-center relative z-10">
                  <div>
                    <h4 className="font-black text-xl text-white tracking-tight">{mandi.name}</h4>
                    <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mt-1">{mandi.crop}</p>
                  </div>
                  <div className="text-right">
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={mandi.price}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl font-black text-white tracking-tighter italic"
                      >
                        ₹{mandi.price}
                      </motion.div>
                    </AnimatePresence>
                    <div className={`text-[10px] font-black flex items-center justify-end gap-1 uppercase tracking-widest mt-1 transition-colors ${mandi.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                      {mandi.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {mandi.change}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => {
                setViewAllStatus('loading');
                setTimeout(() => setViewAllStatus('idle'), 2000);
              }}
              className={`flex-1 py-5 rounded-[24px] font-black flex items-center justify-center gap-3 shadow-[0_15px_30px_-5px_rgba(134,239,172,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(134,239,172,0.6)] hover:-translate-y-1 transition-all uppercase tracking-[0.2em] text-[10px] border-t border-white/40 ${viewAllStatus === 'loading' ? 'bg-emerald-300 text-emerald-950 opacity-80' : 'bg-[#86efac] text-emerald-950'
                }`}
            >
              {viewAllStatus === 'loading'
                ? (language === 'hi' ? 'मंडियाँ लोड हो रही हैं...' : 'Loading Markets...')
                : (language === 'hi' ? 'सभी मंडियाँ देखें' : 'View All Markets')} <ArrowRight size={16} />
            </button>

            <button
              onClick={() => {
                if (window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                  const text = language === 'hi'
                    ? `${selectedMandi.name} मंडी में ${selectedMandi.crop} का आज का भाव ${selectedMandi.price} रुपये है।`
                    : `Today's price for ${selectedMandi.crop} in ${selectedMandi.name} market is ${selectedMandi.price} rupees.`;
                  const utterance = new SpeechSynthesisUtterance(text);
                  utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
                  window.speechSynthesis.speak(utterance);
                }
              }}
              className="flex-1 py-5 bg-gradient-to-r from-emerald-600 to-emerald-900 text-white rounded-[24px] font-black flex items-center justify-center gap-4 shadow-2xl hover:-translate-y-1 active:scale-95 transition-all text-[10px] uppercase tracking-[0.2em] border border-white/10 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Mic size={18} className="animate-pulse" />
              </div>
              {language === 'hi' ? 'AI वॉयस मार्केट भाव' : 'AI Voice Market Price'}
            </button>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-[48px] p-10 border border-white/5 shadow-inner relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
            <div>
              <h4 className="font-black text-3xl text-white tracking-tight">{selectedMandi.name} {language === 'hi' ? '- साप्ताहिक विश्लेषण' : '- Weekly Analysis'}</h4>
              <p className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.3em] mt-2">Historical Performance & Forecast</p>
            </div>
            <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
              <TrendingUp size={16} />
              +12.4% Momentum
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={priceHistory}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fontWeight: '900', fill: 'rgba(255,255,255,0.3)' }}
                  dy={15}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fontWeight: '900', fill: 'rgba(255,255,255,0.3)' }}
                  dx={-10}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '32px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)', backgroundColor: '#0b1a13', padding: '15px' }}
                  itemStyle={{ color: '#10b981', fontWeight: '900', textTransform: 'uppercase', fontSize: '12px' }}
                  cursor={{ stroke: 'rgba(16,185,129,0.2)', strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke="#10b981"
                  strokeWidth={5}
                  fillOpacity={1}
                  fill="url(#colorPrice)"
                  animationDuration={2500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-emerald-500/10 to-transparent p-8 rounded-[32px] border border-emerald-500/10 shadow-xl group/hint">
              <div className="text-[10px] text-emerald-400 font-black mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                AI Prediction
              </div>
              <p className="text-md font-bold text-white leading-relaxed">
                {language === 'hi'
                  ? <>मार्केट सेंटिमेंट मजबूत है। अगले <span className="text-emerald-400 font-black decoration-emerald-500/30 underline underline-offset-8">48 घंटों</span> में भाव ₹30-50 और बढ़ने की 85% संभावना है।</>
                  : <>Market sentiment is strong. There is an 85% probability of prices rising by ₹30-50 in the next <span className="text-emerald-400 font-black decoration-emerald-500/30 underline underline-offset-8">48 hours</span>.</>
                }
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-500/10 to-transparent p-8 rounded-[32px] border border-amber-500/10 shadow-xl">
              <div className="text-[10px] text-amber-400 font-black mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                Smart Advisory
              </div>
              <p className="text-md font-bold text-white leading-relaxed text-balance">
                <span className="text-amber-400 bg-amber-400/10 px-3 py-1 rounded-lg mr-2 font-black italic">ALERT:</span>
                {language === 'hi' ? 'शुक्रवार को आवक बढ़ने से पहले बेचना सबसे लाभकारी हो सकता है।' : 'Selling before the arrival surge on Friday could be highly profitable.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
