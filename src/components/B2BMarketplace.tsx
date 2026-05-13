import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, TrendingUp, CheckCircle2, MapPin, Phone, Star } from 'lucide-react';

export default function B2BMarketplace() {
  const [filter, setFilter] = useState('All');

  const listings = [
    { id: 1, farmer: 'Ramesh Singh', crop: 'Organic Wheat', grade: 'A+', price: '₹2,600/q', qty: '50 Quintals', location: 'Sehore, MP', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400' },
    { id: 2, farmer: 'Kisan Bhai (You)', crop: 'Soybean', grade: 'A', price: '₹4,800/q', qty: '20 Quintals', location: 'Bhopal, MP', image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400', isMine: true },
    { id: 3, farmer: 'Suresh Patel', crop: 'Onion', grade: 'B+', price: '₹1,500/q', qty: '100 Quintals', location: 'Indore, MP', image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 w-full border border-white/5 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -mr-32 -mt-32 blur-[80px] pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-start justify-between gap-6 relative z-10 mb-10">
        <div>
          <h2 className="text-3xl font-black text-white flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              <ShoppingBag className="text-white" size={28} />
            </div>
            Direct B2B Market
          </h2>
          <p className="text-blue-200/70 font-bold mt-2 ml-18 max-w-md">
            Bypass middlemen. Sell directly to verified restaurants and wholesalers at a premium price based on AI crop grading.
          </p>
        </div>

        <button className="px-8 py-4 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all flex items-center gap-2">
          <TrendingUp size={16} /> List Your Crop
        </button>
      </div>

      <div className="flex gap-4 mb-8 relative z-10 overflow-x-auto pb-2">
        {['All', 'A+ Grade', 'My Listings', 'Near Me'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
              filter === f 
                ? 'bg-blue-500 text-white border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.4)]' 
                : 'bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {listings.map(item => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-black/40 backdrop-blur-md rounded-3xl overflow-hidden border ${item.isMine ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.15)]' : 'border-white/10'}`}
          >
            <div className="h-40 relative">
              <img src={item.image} alt={item.crop} className="w-full h-full object-cover opacity-80 mix-blend-screen" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 flex items-center gap-1">
                <Star className="text-yellow-400" size={12} fill="currentColor" />
                <span className="text-white font-black text-xs">{item.grade} Grade</span>
              </div>
              {item.isMine && (
                <div className="absolute top-4 left-4 bg-blue-500 text-white px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-widest shadow-lg">
                  Your Listing
                </div>
              )}
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-black text-white">{item.crop}</h3>
                  <div className="flex items-center gap-1 text-white/50 text-xs font-bold mt-1">
                    <MapPin size={12} /> {item.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-emerald-400">{item.price}</div>
                  <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-1">Avail: {item.qty}</div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                    <CheckCircle2 className="text-blue-400" size={16} />
                  </div>
                  <div className="text-xs font-bold text-white/70">{item.farmer}</div>
                </div>
                <button className="w-10 h-10 bg-white/5 hover:bg-white/20 transition-colors rounded-xl flex items-center justify-center text-white border border-white/10">
                  <Phone size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
