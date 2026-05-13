import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, CheckCircle2, Mic, TrendingUp, ShieldCheck, Music } from 'lucide-react';
import { cn } from '../lib/utils';

interface Scene {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  icon: React.ReactNode;
  duration: number;
}

const scenes: Scene[] = [
  {
    id: 1,
    title: "डिजिटल किसान - लाइव डेमो",
    subtitle: "देखें कैसे किसान भाई स्मार्टफोन से कर रहे हैं स्मार्ट खेती।",
    image: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&q=80&w=1200",
    icon: <CheckCircle2 className="w-8 h-8" />,
    duration: 7000
  },
  {
    id: 2,
    title: "रोगों की तुरंत पहचान",
    subtitle: "बस एक फोटो खींचें और पाएं सटीक वैज्ञानिक समाधान।",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1200",
    icon: <ShieldCheck className="w-8 h-8" />,
    duration: 6000
  },
  {
    id: 3,
    title: "वॉयस असिस्टेंट (AI)",
    subtitle: "अपनी भाषा में बोलकर पूछें विशेषज्ञ सलाह।",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=1200",
    icon: <Mic className="w-8 h-8" />,
    duration: 5000
  },
  {
    id: 4,
    title: "मंडी के लाइव भाव",
    subtitle: "सही समय पर सही भाव, मुनाफे की 100% गारंटी।",
    image: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&q=80&w=1200",
    icon: <TrendingUp className="w-8 h-8" />,
    duration: 5000
  }
];

export default function SimulatedVideo() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const bgMusicRef = useRef<HTMLAudioElement>(null);

  const speak = (text: string) => {
    if (window.speechSynthesis && !isMuted) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const setVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const hindiVoice = voices.find(v => (v.lang.includes('hi') || v.name.includes('Hindi')) && v.localService);
        if (hindiVoice) {
          utterance.voice = hindiVoice;
        }
        utterance.lang = 'hi-IN';
        utterance.rate = 0.85;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
      };

      if (window.speechSynthesis.getVoices().length > 0) {
        setVoice();
      } else {
        window.speechSynthesis.onvoiceschanged = setVoice;
      }
    }
  };

  const handleStart = () => {
    setIsPlaying(true);
    setHasStarted(true);
    if (bgMusicRef.current) {
      bgMusicRef.current.play().catch(err => console.error("Music play failed:", err));
    }
  };

  useEffect(() => {
    if (isPlaying && hasStarted) {
      speak(scenes[currentScene].subtitle);
    } else {
      window.speechSynthesis?.cancel();
    }
  }, [currentScene, isPlaying, isMuted, hasStarted]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setCurrentScene((prevScene) => (prevScene + 1) % scenes.length);
            return 0;
          }
          return prev + (100 / (scenes[currentScene].duration / 50));
        });
      }, 50);
    }
    return () => {
      clearInterval(interval);
      window.speechSynthesis?.cancel();
    };
  }, [isPlaying, currentScene]);

  useEffect(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.volume = 0.2;
      if (isPlaying && !isMuted) {
        bgMusicRef.current.play().catch(() => {});
      } else {
        bgMusicRef.current.pause();
      }
    }
  }, [isPlaying, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);
  const restart = () => {
    setCurrentScene(0);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl group border border-white/10">
      <audio 
        ref={bgMusicRef} 
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      />

      {!hasStarted && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="w-24 h-24 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-emerald-500 transition-all cursor-pointer group"
          >
            <Play size={40} className="ml-2 group-hover:scale-110 transition-transform" />
            <div className="absolute -bottom-12 whitespace-nowrap text-white font-black uppercase tracking-widest text-sm">
              डेमो शुरू करें (Start Demo)
            </div>
          </motion.button>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img 
            src={scenes[currentScene].image} 
            alt={scenes[currentScene].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute top-20 right-10 flex flex-col items-center gap-4">
        <AnimatePresence>
          {!isMuted && isPlaying && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex items-end gap-1 h-12"
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={i}
                  animate={{ height: [10, 40, 20, 35, 10] }}
                  transition={{ 
                    duration: 0.6, 
                    repeat: Infinity, 
                    delay: i * 0.1,
                    ease: "easeInOut"
                  }}
                  className="w-1.5 bg-emerald-400 rounded-full"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
          <div className={cn("w-2 h-2 rounded-full", !isMuted && isPlaying ? "bg-red-500 animate-pulse" : "bg-slate-400")} />
          <span className="text-[10px] text-white/80 font-black uppercase tracking-widest">
            {isMuted ? "Audio Muted" : "AI Narrator"}
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 space-y-6">
        <motion.div
          key={`content-${currentScene}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-3"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-emerald-800/90 to-emerald-950/90 backdrop-blur-md text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-2xl border border-white/20"
          >
            <div className="p-1 bg-white/20 rounded-md animate-pulse">
                {scenes[currentScene].icon}
            </div>
            {scenes[currentScene].title}
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h2 
              key={currentScene}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="text-3xl md:text-6xl font-black text-white leading-[1.05] tracking-tighter drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] max-w-4xl"
            >
              <span className="bg-gradient-to-r from-white via-white to-emerald-300 bg-clip-text text-transparent">
                  {scenes[currentScene].subtitle}
              </span>
            </motion.h2>
          </div>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            key={`progress-${currentScene}`}
            transition={{ duration: scenes[currentScene].duration / 1000, ease: "linear" }}
            className="w-24 h-1 bg-emerald-500 rounded-full origin-left mt-4 shadow-[0_0_10px_#10b981]"
          />
        </motion.div>

        <div className="flex flex-col gap-4 pt-4">
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
            <motion.div 
              className="h-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between text-white/90">
            <div className="flex items-center gap-8">
              <button onClick={togglePlay} className="hover:text-emerald-400 transition-colors cursor-pointer scale-125">
                {isPlaying ? <Pause size={28} /> : <Play size={28} />}
              </button>
              <button onClick={restart} className="hover:text-emerald-400 transition-colors cursor-pointer">
                <RotateCcw size={22} />
              </button>
              <div className="text-sm font-black font-mono tracking-widest bg-white/10 px-3 py-1 rounded-lg">
                0{currentScene + 1} / 0{scenes.length}
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <button onClick={toggleMute} className="hover:text-emerald-400 transition-colors cursor-pointer">
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
              <Maximize size={24} className="hover:text-emerald-400 cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-8 left-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-xl border border-white/20">
          <Music size={20} />
        </div>
        <div>
          <div className="text-white font-black text-sm uppercase tracking-tighter drop-shadow-md">
            Krishi Bandhu <span className="text-emerald-400">AI</span>
          </div>
          <div className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Digital Farmer Guide</div>
        </div>
      </div>
    </div>
  );
}

