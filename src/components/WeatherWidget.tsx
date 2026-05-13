import React, { useState, useEffect } from 'react';
import { Cloud, CloudRain, CloudLightning, Sun, Wind, Droplets, MapPin, Search, Calendar, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';

const initialWeatherData = {
  current: {
    temp: 0,
    condition: 'Sunny',
    humidity: 0,
    wind: 0,
    location: 'Loading...',
  },
  forecast: [] as {day: string, temp: number, condition: string}[]
};

const API_KEY = 'c1fabe7a76a4c8cd97376350081cd828';

const RainAnimation = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 600, opacity: [0, 1, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          delay: Math.random() * 2,
          ease: "linear"
        }}
        style={{
          left: `${Math.random() * 100}%`,
          width: '1px',
          height: '20px',
          background: 'linear-gradient(to bottom, transparent, #60a5fa)'
        }}
        className="absolute"
      />
    ))}
  </div>
);

const CloudAnimation = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ x: -200, y: Math.random() * 200 }}
        animate={{ x: 1200 }}
        transition={{
          duration: 30 + Math.random() * 20,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 20
        }}
        className="absolute"
      >
        <Cloud size={100 + Math.random() * 100} className="text-emerald-400" />
      </motion.div>
    ))}
  </div>
);

const SunAnimation = () => (
  <div className="absolute top-0 right-0 p-4 opacity-[0.05] pointer-events-none group-hover:opacity-[0.1] transition-opacity">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
    >
      <Sun size={240} className="text-amber-400" />
    </motion.div>
  </div>
);

const StormAnimation = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <RainAnimation />
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0, 1, 0, 0, 0.8, 0, 0] }}
      transition={{ duration: 4, repeat: Infinity, times: [0, 0.4, 0.42, 0.45, 0.6, 0.62, 0.65, 1] }}
      className="absolute inset-0 bg-white/30 mix-blend-overlay"
    />
  </div>
);

export default function WeatherWidget() {
  const { t } = useTranslation();
  const { language } = useStore();
  const [searchTerm, setSearchTerm] = useState('Bhopal');
  const [searchInput, setSearchInput] = useState('');
  const [weatherData, setWeatherData] = useState(initialWeatherData);
  const [loading, setLoading] = useState(true);

  const mapCondition = (main: string) => {
    if (main === 'Clear') return 'Sunny';
    if (main === 'Clouds') return 'Cloudy';
    if (main === 'Rain' || main === 'Drizzle') return 'Rain';
    if (main === 'Thunderstorm') return 'Storm';
    return 'Sunny';
  };

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        // Fetch Current Weather
        const currentRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${searchTerm}&appid=${API_KEY}&units=metric`);
        const currentData = await currentRes.json();
        
        if (currentData.cod !== 200) throw new Error(currentData.message);

        // Fetch Forecast
        const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${searchTerm}&appid=${API_KEY}&units=metric`);
        const forecastData = await forecastRes.json();

        const dailyForecasts = forecastData.list.filter((item: any) => item.dt_txt.includes('12:00:00')).map((item: any) => ({
          day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
          temp: Math.round(item.main.temp),
          condition: mapCondition(item.weather[0].main)
        }));

        setWeatherData({
          current: {
            temp: Math.round(currentData.main.temp),
            condition: mapCondition(currentData.weather[0].main),
            humidity: currentData.main.humidity,
            wind: Math.round(currentData.wind.speed * 3.6), // Convert m/s to km/h
            location: `${currentData.name}, ${currentData.sys.country}`,
          },
          forecast: dailyForecasts
        });
      } catch (err) {
        console.error("Failed to fetch weather data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [searchTerm]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchInput.trim()) {
      setSearchTerm(searchInput.trim());
    }
  };

  const renderWeatherBG = (condition: string) => {
    switch (condition) {
      case 'Storm':
        return <StormAnimation />;
      case 'Rain':
        return <RainAnimation />;
      case 'Cloudy':
      case 'Partly Cloudy':
        return <CloudAnimation />;
      case 'Sunny':
      default:
        return <SunAnimation />;
    }
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'Sunny': return <Sun className="text-amber-400" size={48} />;
      case 'Rain': return <CloudRain className="text-blue-400" size={48} />;
      case 'Storm': return <CloudLightning className="text-indigo-400" size={48} />;
      case 'Partly Cloudy': 
      case 'Cloudy': return <Cloud className="text-emerald-400" size={48} />;
      default: return <Sun className="text-amber-400" size={48} />;
    }
  };



  return (
    <div className="bg-[#0b1a13]/60 backdrop-blur-3xl rounded-[40px] p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
      {renderWeatherBG(weatherData.current.condition)}
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
            <MapPin className="text-emerald-400" size={24} />
          </div>
          <div>
            <h3 className="font-black text-2xl text-white tracking-tight">{weatherData.current.location}</h3>
            <p className="text-[10px] text-emerald-400 uppercase font-black tracking-[0.2em]">{t('weather')}</p>
          </div>
        </div>
        
        <div className="relative w-full md:w-80">
          <input 
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearch}
            placeholder={language === 'hi' ? "खोजें (जैसे: Indore, Bhopal)" : "Search (e.g., Indore, Bhopal)"}
            className="w-full pl-12 pr-4 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 focus:ring-2 focus:ring-emerald-500 outline-none text-sm text-white font-bold placeholder:text-white/20"
          />
          <Search 
            className="absolute left-4 top-4 text-emerald-400/50 cursor-pointer" 
            size={18} 
            onClick={() => searchInput.trim() && setSearchTerm(searchInput.trim())}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center bg-white/5 backdrop-blur-md p-8 rounded-[32px] border border-white/10 shadow-inner">
        <div className="flex items-center gap-8">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]"
          >
            {getWeatherIcon(weatherData.current.condition)}
          </motion.div>
          <div>
            <div className="text-6xl font-black text-white tracking-tighter">{weatherData.current.temp}°C</div>
            <div className="text-sm text-emerald-400 font-black uppercase tracking-widest mt-1">
                {language === 'hi' ? (weatherData.current.condition === 'Sunny' ? 'धूप खिली है' : weatherData.current.condition) : weatherData.current.condition}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Droplets className="text-blue-400" size={20} />
            </div>
            <div>
              <div className="text-[10px] text-emerald-400/50 font-black uppercase tracking-widest">{language === 'hi' ? 'नमी' : 'Humidity'}</div>
              <div className="font-black text-lg text-white">{weatherData.current.humidity}%</div>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <Wind className="text-emerald-400" size={20} />
            </div>
            <div>
              <div className="text-[10px] text-emerald-400/50 font-black uppercase tracking-widest">{language === 'hi' ? 'हवा' : 'Wind'}</div>
              <div className="font-black text-lg text-white">{weatherData.current.wind} km/h</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between mb-6">
          <h4 className="font-black flex items-center gap-3 text-white uppercase tracking-tight">
            <Calendar size={20} className="text-emerald-400" />
            {language === 'hi' ? '7 दिनों का पूर्वानुमान' : '7-Day Forecast'}
          </h4>
          <button className="text-[10px] text-emerald-400 font-black flex items-center hover:text-white transition-colors uppercase tracking-[0.2em] group">
            {language === 'hi' ? 'विस्तार से देखें' : 'View Details'} <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide">
          {weatherData.forecast.map((f, i) => (
            <div key={i} className="flex-shrink-0 w-28 bg-white/5 backdrop-blur-sm p-6 rounded-3xl flex flex-col items-center gap-4 border border-white/5 group hover:border-emerald-500/50 transition-all cursor-pointer">
              <span className="text-[10px] font-black text-emerald-400/50 uppercase tracking-widest">{f.day}</span>
              <div className="group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(16,185,129,0.2)]">
                {getWeatherIcon(f.condition)}
              </div>
              <span className="font-black text-xl text-white italic">{f.temp}°</span>
            </div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 p-6 rounded-[32px] flex gap-6 items-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-amber-500 text-amber-950 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)]">
          <Sun size={28} />
        </div>
        <div>
          <h5 className="font-black text-amber-400 uppercase tracking-widest text-xs">{language === 'hi' ? 'AI मौसम सलाह' : 'AI Weather Advisory'}</h5>
          <p className="text-sm text-emerald-100/80 font-bold mt-1 leading-relaxed">
            {language === 'hi' ? 'आगामी 3 दिनों में बारिश की कोई संभावना नहीं है। आज गेहूं की सिंचाई के लिए उत्तम समय है।' : 'No rain expected in the next 3 days. Today is an optimal time for irrigating wheat.'}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

