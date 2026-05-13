import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, Volume2, User, Bot, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { cn } from '../lib/utils';

export default function VoiceAssistant() {
  const { t } = useTranslation();
  const { language } = useStore();
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: language === 'hi' ? 'नमस्ते! मैं आपका कृषि साथी हूँ। मैं आपकी खेती में कैसे मदद कर सकता हूँ?' : 'Hello! I am your Krishi AI partner. How can I help you with your farming today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setInputValue('');
    setIsProcessing(true);

    try {
      const API_KEY = process.env.GEMINI_API_KEY || '';
      
      const apiMessages: any[] = [
        { role: 'user', parts: [{ text: "You are Krishi Bandhu AI, an expert agricultural assistant for Indian farmers. Provide highly concise, actionable farming advice. Keep responses under 3 sentences. Answer in the same language the user speaks." }] },
        { role: 'model', parts: [{ text: "Understood. I am Krishi Bandhu AI. How can I help you today?" }] }
      ];

      const history = messages.slice(1);
      history.forEach(msg => {
         if (msg.content.includes('Error:') || msg.content.includes('सर्वर एरर')) return;
         apiMessages.push({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }]
         });
      });

      apiMessages.push({ role: 'user', parts: [{ text }] });

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: apiMessages })
      });

      
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'API Error');
      
      const responseText = data.candidates[0].content.parts[0].text;
      
      setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
      speak(responseText);
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      const errorMsg = language === 'hi' 
        ? `सर्वर एरर: ${error.message || 'संपर्क नहीं हो पा रहा है।'}` 
        : `Error: ${error.message || "Couldn't connect to the server."}`;
      setMessages(prev => [...prev, { role: 'assistant', content: errorMsg }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Browser does not support speech recognition.");
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSend(transcript);
    };

    recognition.start();
  };

  return (
    <div className="flex flex-col h-[550px] w-full max-w-2xl mx-auto rounded-[40px] overflow-hidden bg-[#0b1a13]/40 backdrop-blur-3xl border border-white/10 shadow-2xl relative">
      <div className="p-6 bg-emerald-900/50 text-white flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 backdrop-blur-md flex items-center justify-center relative shadow-inner border border-white/10">
            <Bot size={28} className="text-emerald-400" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-emerald-900 animate-pulse" />
          </div>
          <div>
            <h3 className="font-black text-xl tracking-tight leading-none mb-1">{t('voice_assistant')}</h3>
            <span className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-black flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                AI Agent Active
            </span>
          </div>
        </div>
        <button 
          onClick={startListening}
          className={cn(
            "w-12 h-12 rounded-2xl transition-all flex items-center justify-center shadow-lg",
            isListening 
              ? "bg-red-500 animate-bounce ring-4 ring-red-500/20" 
              : "bg-[#86efac] text-emerald-950 hover:bg-[#bbf7d0] active:scale-95 shadow-[0_5px_15px_-3px_rgba(134,239,172,0.3)] border-t border-white/40"
          )}
        >
          {isListening ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
      </div>

      <div className="relative flex items-center justify-center w-full h-24 bg-white/5 backdrop-blur-sm">
         <div className="absolute w-24 h-24 bg-emerald-400 rounded-full blur-3xl opacity-5 pulse-ring"></div>
         <div className="relative flex items-end justify-center gap-1.5 h-8">
           {[...Array(5)].map((_, i) => (
             <motion.div
               key={i}
               animate={{ height: isListening ? [10, 32, 10] : [10, 15, 10] }}
               transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
               className="w-1 bg-emerald-500 rounded-full"
             />
           ))}
         </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-transparent custom-scrollbar">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex items-start gap-3 max-w-[90%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "p-4 rounded-3xl text-sm font-bold leading-relaxed shadow-xl",
                msg.role === 'user' 
                  ? "bg-emerald-600 text-white rounded-tr-none border-t border-white/20" 
                  : "bg-white/5 backdrop-blur-md text-emerald-100 rounded-tl-none border border-white/10"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 text-emerald-400 italic text-xs font-black uppercase tracking-widest px-2"
            >
              <Loader2 className="animate-spin" size={14} />
              {language === 'hi' ? 'AI सोच रहा है...' : 'Assistant is thinking...'}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-emerald-950/40 border-t border-white/5">
        <div className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isProcessing && handleSend(inputValue)}
            placeholder={language === 'hi' ? 'अपनी बात यहाँ लिखें...' : 'Type your message here...'}
            disabled={isProcessing}
            className="flex-1 px-5 py-4 rounded-2xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-bold text-sm placeholder:text-white/20 disabled:opacity-50"
          />
          <button 
            onClick={() => handleSend(inputValue)}
            disabled={isProcessing}
            className="w-14 h-14 bg-[#86efac] text-emerald-950 rounded-2xl flex items-center justify-center transition-all shadow-[0_10px_20px_-5px_rgba(134,239,172,0.3)] hover:bg-[#bbf7d0] hover:-translate-y-0.5 border-t border-white/40 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}

