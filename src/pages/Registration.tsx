import React from 'react';
import { motion } from 'motion/react';
import { User, Phone, MapPin, Sprout, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';

export default function Registration() {
  const navigate = useNavigate();
  const { updateUser } = useStore();
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    location: '',
    farmingType: 'Organic'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      ...formData,
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F0F4F1] flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/leaf.png')]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 overflow-hidden border border-emerald-100"
      >
        <div className="bg-emerald-700 p-8 text-white text-center">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-white/20">
            <User size={40} />
          </div>
          <h2 className="text-3xl font-black mb-2">किसान पंजीकरण</h2>
          <p className="text-emerald-100/80 font-medium">अपना विवरण भरें और डिजिटल खेती शुरू करें</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-black text-emerald-900 uppercase tracking-widest pl-1">आपका नाम (Name)</label>
              <div className="relative">
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="जैसे: राम निवास"
                  className="w-full pl-12 pr-4 py-4 bg-emerald-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold"
                />
                <User className="absolute left-4 top-4 text-emerald-600" size={20} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-emerald-900 uppercase tracking-widest pl-1">मोबाइल नंबर (Phone)</label>
              <div className="relative">
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full pl-12 pr-4 py-4 bg-emerald-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold"
                />
                <Phone className="absolute left-4 top-4 text-emerald-600" size={20} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-emerald-900 uppercase tracking-widest pl-1">स्थान (Location)</label>
              <div className="relative">
                <input 
                  required
                  type="text" 
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  placeholder="जैसे: भोपाल, मध्य प्रदेश"
                  className="w-full pl-12 pr-4 py-4 bg-emerald-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold"
                />
                <MapPin className="absolute left-4 top-4 text-emerald-600" size={20} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-emerald-900 uppercase tracking-widest pl-1">खेती का प्रकार (Farming)</label>
              <div className="relative">
                <select 
                  value={formData.farmingType}
                  onChange={e => setFormData({...formData, farmingType: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-emerald-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold appearance-none"
                >
                  <option value="Organic">जैविक खेती (Organic)</option>
                  <option value="Conventional">पारंपरिक खेती</option>
                  <option value="Commercial">व्यावसायिक खेती</option>
                </select>
                <Sprout className="absolute left-4 top-4 text-emerald-600" size={20} />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-emerald-700 text-white font-black rounded-2xl shadow-xl shadow-emerald-700/20 hover:bg-emerald-800 transition-all flex items-center justify-center gap-3 group uppercase tracking-widest"
          >
            साइन अप करें (Register)
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
