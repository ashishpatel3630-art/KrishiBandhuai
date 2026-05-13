import React, { useState, useEffect } from 'react';
import { Plane, Droplets, Leaf, Map, Crosshair, Thermometer, Battery, Signal, Zap, Clock, Star, CalendarDays, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

const droneServices = [
  { id: 'monitoring', title: 'Crop Monitoring', icon: Crosshair, price: '₹500/Acre', desc: 'High-res multispectral imaging for early disease detection.' },
  { id: 'spraying', title: 'Pesticide Spraying', icon: Droplets, price: '₹800/Acre', desc: 'Precision spraying saving 30% chemicals and 90% water.' },
  { id: 'seeding', title: 'Seed Spreading', icon: Leaf, price: '₹600/Acre', desc: 'Uniform seed distribution for optimal yield.' },
  { id: 'mapping', title: 'Field Mapping', icon: Map, price: '₹1200/Farm', desc: 'Detailed 3D topographical maps of your entire farmland.' }
];

const testimonials = [
  { name: 'Ramesh Patel', loc: 'Sehore', text: 'Drone spraying saved me two days of manual labor. Highly recommended!', rating: 5 },
  { name: 'Suresh Kumar', loc: 'Vidisha', text: 'The crop health analysis found pests I couldn\'t see. Saved my entire yield.', rating: 5 },
  { name: 'Anil Sharma', loc: 'Bhopal', text: 'Very affordable and fast service. The pilot was very professional.', rating: 4 }
];

export default function DroneServices() {
  const { t } = useTranslation();
  const [activeService, setActiveService] = useState(droneServices[1].id);
  const [farmSize, setFarmSize] = useState(5);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'booking' | 'booked'>('idle');

  // Live Telemetry Mock
  const [telemetry, setTelemetry] = useState({ battery: 85, signal: 98, altitude: 12, speed: 15 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        battery: Math.max(0, prev.battery - 0.1),
        signal: 90 + Math.random() * 10,
        altitude: 10 + Math.random() * 4,
        speed: 14 + Math.random() * 2
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleBooking = () => {
    setBookingStatus('booking');
    setTimeout(() => {
      setBookingStatus('booked');
      setTimeout(() => setBookingStatus('idle'), 4000);
    }, 2000);
  };

  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 border border-white/5 shadow-2xl relative overflow-hidden group w-full">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#81C784]/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12 relative z-10">
        <div>
          <h3 className="text-4xl font-black flex items-center gap-4 text-white uppercase tracking-tight">
            <div className="w-16 h-16 bg-gradient-to-br from-[#2E7D32] to-[#1b5e20] rounded-2xl flex items-center justify-center shadow-2xl shadow-green-900/40 border border-green-500/30">
              <Plane className="text-white" size={32} />
            </div>
            Krishi Drone Services
          </h3>
          <p className="text-[10px] text-[#81C784] font-black uppercase tracking-[0.3em] mt-3 ml-2 flex items-center gap-3">
             <span className="w-2 h-2 bg-[#81C784] rounded-full animate-ping" />
             Next-Gen Aerial Farming
          </p>
        </div>
      </div>

      {/* Hero Animation & Telemetry Grid */}
      <div className="grid lg:grid-cols-3 gap-8 mb-12 relative z-10">
        <div className="lg:col-span-2 bg-gradient-to-b from-[#0a140f] to-[#040806] rounded-[32px] border border-white/10 overflow-hidden relative min-h-[300px] flex items-center justify-center shadow-inner">
           {/* Mock Farm Grid Background */}
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(129, 199, 132, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(129, 199, 132, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
           
           {/* Animated Drone */}
           <motion.div 
             animate={{ 
               y: [0, -20, 0, 10, 0],
               x: [0, 50, -50, 20, 0],
               rotateZ: [0, 5, -5, 0]
             }}
             transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
             className="relative z-10 drop-shadow-[0_20px_30px_rgba(46,125,50,0.5)]"
           >
             <Plane size={120} className="text-[#81C784] -rotate-45" />
             <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-emerald-500/20 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl animate-pulse" />
           </motion.div>

           {/* Scanning Beam */}
           <motion.div 
             animate={{ x: [-200, 200, -200] }}
             transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
             className="absolute bottom-10 w-48 h-32 bg-gradient-to-t from-[#81C784]/30 to-transparent blur-md skew-x-12"
           />
           
           {/* Telemetry Overlay */}
           <div className="absolute top-6 left-6 grid grid-cols-2 gap-4">
             <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center gap-3">
               <Battery className="text-emerald-400" size={16} />
               <div>
                 <div className="text-[8px] uppercase text-white/50 font-black tracking-widest">Battery</div>
                 <div className="text-sm text-white font-black">{telemetry.battery.toFixed(1)}%</div>
               </div>
             </div>
             <div className="bg-black/60 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center gap-3">
               <Signal className="text-blue-400" size={16} />
               <div>
                 <div className="text-[8px] uppercase text-white/50 font-black tracking-widest">Signal</div>
                 <div className="text-sm text-white font-black">{telemetry.signal.toFixed(0)}%</div>
               </div>
             </div>
           </div>
        </div>

        {/* Stats Column */}
        <div className="space-y-4">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[32px] flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400">
              <Droplets size={24} />
            </div>
            <div>
              <div className="text-3xl font-black text-white">90%</div>
              <div className="text-[10px] text-white/50 font-black uppercase tracking-widest mt-1">Water Saved</div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[32px] flex items-center gap-4">
            <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-400">
              <Clock size={24} />
            </div>
            <div>
              <div className="text-3xl font-black text-white">10x</div>
              <div className="text-[10px] text-white/50 font-black uppercase tracking-widest mt-1">Faster than Manual</div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#2E7D32]/40 to-transparent border border-[#81C784]/30 p-6 rounded-[32px] flex items-center gap-4 shadow-lg shadow-green-900/20">
            <div className="w-14 h-14 bg-[#81C784]/20 rounded-2xl flex items-center justify-center text-[#81C784]">
              <Crosshair size={24} />
            </div>
            <div>
              <div className="text-3xl font-black text-white">99%</div>
              <div className="text-[10px] text-[#81C784] font-black uppercase tracking-widest mt-1">Spray Precision</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 relative z-10">
        {/* Booking Form */}
        <div className="bg-[#040806]/80 backdrop-blur-xl border border-white/5 p-8 rounded-[40px] shadow-2xl">
           <h4 className="text-2xl font-black text-white mb-8 uppercase tracking-tight flex items-center gap-3">
             <CalendarDays className="text-[#81C784]" />
             Book a Drone Pilot
           </h4>
           
           <div className="space-y-6">
             {/* Service Selection */}
             <div>
               <label className="text-[10px] text-white/50 font-black uppercase tracking-widest mb-3 block">Select Service</label>
               <div className="grid grid-cols-2 gap-3">
                 {droneServices.map(service => {
                   const isActive = activeService === service.id;
                   return (
                     <button 
                       key={service.id}
                       onClick={() => setActiveService(service.id)}
                       className={`p-4 rounded-2xl border text-left transition-all ${
                         isActive ? 'bg-[#2E7D32]/20 border-[#81C784] shadow-[0_0_20px_rgba(46,125,50,0.3)]' : 'bg-white/5 border-white/10 hover:bg-white/10'
                       }`}
                     >
                       <service.icon size={20} className={isActive ? 'text-[#81C784] mb-2' : 'text-white/40 mb-2'} />
                       <div className={`text-sm font-black ${isActive ? 'text-white' : 'text-white/70'}`}>{service.title}</div>
                       <div className={`text-[10px] font-black mt-1 ${isActive ? 'text-[#81C784]' : 'text-white/30'}`}>{service.price}</div>
                     </button>
                   );
                 })}
               </div>
             </div>

             {/* Farm Size Slider */}
             <div>
                <div className="flex justify-between text-[10px] text-white/50 font-black uppercase tracking-widest mb-3">
                  <label>Farm Size (Acres)</label>
                  <span className="text-[#81C784] text-sm">{farmSize} Acres</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="50" 
                  value={farmSize} 
                  onChange={(e) => setFarmSize(Number(e.target.value))}
                  className="w-full accent-[#81C784]" 
                />
             </div>

             {/* Booking Action */}
             <div className="pt-4">
                <div className="flex justify-between items-center mb-6 px-4 py-3 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-xs text-white/60 font-bold uppercase tracking-widest">Estimated Cost</span>
                  <span className="text-2xl font-black text-white italic">
                    ₹{farmSize * parseInt(droneServices.find(s => s.id === activeService)?.price.match(/\d+/)![0] || '0')}
                  </span>
                </div>
                <button 
                  onClick={handleBooking}
                  disabled={bookingStatus !== 'idle'}
                  className={`w-full py-5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] transition-all border-t border-white/40 shadow-xl ${
                    bookingStatus === 'booked' ? 'bg-[#81C784] text-green-950 shadow-[0_0_30px_rgba(129,199,132,0.5)]' :
                    bookingStatus === 'booking' ? 'bg-white/10 text-[#81C784] opacity-80' :
                    'bg-[#2E7D32] hover:bg-[#1b5e20] text-white'
                  }`}
                >
                  {bookingStatus === 'idle' ? 'Request Quotation & Book' :
                   bookingStatus === 'booking' ? 'Processing Request...' :
                   'Booking Confirmed! ✅'}
                </button>
             </div>
           </div>
        </div>

        {/* Testimonials */}
        <div>
           <h4 className="text-2xl font-black text-white mb-8 uppercase tracking-tight flex items-center gap-3">
             <Star className="text-amber-400" />
             Farmer Success Stories
           </h4>
           <div className="space-y-4">
             {testimonials.map((t, i) => (
               <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[24px] hover:bg-white/10 transition-colors">
                 <div className="flex items-center gap-1 mb-3">
                   {[...Array(t.rating)].map((_, j) => <Star key={j} size={14} className="text-amber-400 fill-amber-400" />)}
                 </div>
                 <p className="text-sm font-bold text-white/80 leading-relaxed mb-4">"{t.text}"</p>
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-[#81C784]/20 flex items-center justify-center text-[#81C784] font-black text-xs border border-[#81C784]/30">
                     {t.name.charAt(0)}
                   </div>
                   <div>
                     <div className="text-xs font-black text-white">{t.name}</div>
                     <div className="text-[9px] text-white/40 uppercase tracking-widest font-black">{t.loc}</div>
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
