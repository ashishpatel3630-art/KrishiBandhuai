import React from 'react';
import { Link } from 'react-router-dom';
import { User, Phone, MapPin, Sprout, History, Settings, LogOut, ChevronRight, Edit2, ShieldCheck, Camera } from 'lucide-react';
import { useStore } from '../store';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

export default function Profile() {
  const { user, language, theme } = useStore();
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
       <div className="relative h-48 rounded-3xl bg-gradient-to-r from-emerald-700 to-emerald-900 overflow-hidden shadow-xl">
          <div className="absolute inset-0 opacity-20 flex items-center justify-center">
             <Sprout size={200} className="text-white" />
          </div>
          <button className="absolute bottom-4 right-4 p-3 bg-white/20 backdrop-blur-md rounded-xl text-white font-bold text-sm flex items-center gap-2 hover:bg-white/30 transition-all border border-white/20 uppercase tracking-widest">
             <Camera size={18} />
             {t('cover_change')}
          </button>
       </div>

       <div className="relative -mt-20 px-8">
          <div className="flex flex-col md:flex-row items-end gap-6">
             <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-white dark:border-[#08120D] bg-emerald-50 dark:bg-emerald-900 shadow-xl overflow-hidden">
                   <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} alt="Profile" />
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-emerald-700 text-white rounded-full border-4 border-white dark:border-[#08120D] shadow-lg">
                   <Edit2 size={16} />
                </button>
             </div>
             <div className="flex-1 pb-2">
                <h2 className="text-4xl font-black text-white">{user.name}</h2>
                <p className="text-emerald-400 font-bold flex items-center gap-2 mt-1 uppercase tracking-tighter">
                   <MapPin size={16} className="text-emerald-500" />
                   {user.location} • {t('progressive_farmer')}
                </p>
             </div>
             <button className="px-8 py-3 bg-[#86efac] text-emerald-950 font-black rounded-[20px] shadow-[0_15px_30px_-5px_rgba(134,239,172,0.4)] hover:-translate-y-1 transition-all uppercase tracking-[0.2em] text-[10px] border-t border-white/40">
                {t('edit_profile')}
             </button>
          </div>
       </div>

       <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
             <div className="bg-[#0b1a13]/60 backdrop-blur-3xl p-6 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group">
                <h3 className="font-black text-xl mb-4 border-b border-white/10 pb-2 text-white">{t('farmer_info')}</h3>
                <div className="space-y-4">
                   <InfoField icon={Phone} label={t('mobile_number')} value="+91 98XXX XXXXX" />
                   <InfoField icon={Sprout} label={t('farming_type')} value={user.farmingType} />
                   <InfoField icon={MapPin} label={t('district')} value="Huzur, Bhopal" />
                   <InfoField icon={ShieldCheck} label={t('status')} value={t('verified_farmer')} />
                </div>
             </div>

             <Link to="/" className="w-full py-4 px-6 bg-red-50 dark:bg-red-900/10 text-red-500 font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-red-100 transition-all uppercase tracking-widest text-sm">
                <LogOut size={20} />
                {t('logout')}
             </Link>
          </div>

          <div className="md:col-span-2 space-y-6">
             <div className="bg-[#0b1a13]/60 backdrop-blur-3xl p-6 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="flex items-center justify-between mb-6">
                   <h3 className="font-black text-xl flex items-center gap-3 text-white uppercase tracking-tight">
                      <History className="text-emerald-400" />
                      {t('history')}
                   </h3>
                   <button className="text-[10px] text-emerald-400 font-black hover:underline uppercase tracking-widest">{t('view_all')}</button>
                </div>
                
                <div className="space-y-4">
                   <HistoryItem 
                    title="गेहूं का रतुआ रोग की जांच" 
                    date="10 मई, 2026" 
                    status="मध्यम रिक्स" 
                    statusColor="text-amber-500" 
                   />
                   <HistoryItem 
                    title="मिट्टी परीक्षण रिपोर्ट" 
                    date="2 मई, 2026" 
                    status="स्वस्थ मिट्टी" 
                    statusColor="text-emerald-600" 
                   />
                   <HistoryItem 
                    title="सोयाबीन मूल्य चेतावनी" 
                    date="28 अप्रैल, 2026" 
                    status="कीमत बढ़ी" 
                    statusColor="text-blue-500" 
                   />
                </div>
             </div>

             <div className="bg-gradient-to-b from-[#0b291d] to-[#04110b] p-8 rounded-[40px] border border-white/5 relative overflow-hidden shadow-2xl group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none group-hover:bg-emerald-400/20 transition-all" />
                <div className="relative z-10">
                   <h3 className="text-2xl font-black mb-4 text-white uppercase tracking-tight">{t('premium')}</h3>
                   <p className="text-emerald-100/70 mb-8 text-sm font-bold leading-relaxed">{t('premium_desc')}</p>
                   <button className="px-10 py-5 bg-[#86efac] text-emerald-950 font-black rounded-[24px] shadow-[0_15px_30px_-5px_rgba(134,239,172,0.4)] hover:shadow-[0_20px_40px_-5px_rgba(134,239,172,0.6)] hover:-translate-y-1 transition-all uppercase tracking-[0.2em] text-[10px] border-t border-white/40">
                      {t('join_premium')}
                   </button>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}

function InfoField({ icon: Icon, label, value }: any) {
  return (
    <div className="flex items-center gap-3">
       <div className="p-3 bg-white/5 border border-white/10 rounded-[14px] text-emerald-400">
          <Icon size={18} />
       </div>
       <div>
          <div className="text-[10px] text-emerald-100/50 font-black uppercase tracking-widest mb-1">{label}</div>
          <div className="text-sm font-black text-white">{value}</div>
       </div>
    </div>
  );
}

function HistoryItem({ title, date, status, statusColor }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-[24px] border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#0b1a13] rounded-xl flex items-center justify-center text-emerald-400 border border-white/5">
             <History size={16} />
          </div>
          <div>
             <div className="font-black text-white text-sm">{title}</div>
             <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-1">{date}</div>
          </div>
       </div>
       <div className="flex items-center gap-4">
          <span className={cn("text-[10px] font-black uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-full border border-white/10", statusColor)}>{status}</span>
          <ChevronRight size={18} className="text-white/30 group-hover:text-emerald-400 transition-colors" />
       </div>
    </div>
  );
}
