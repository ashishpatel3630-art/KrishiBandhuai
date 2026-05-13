import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Video, MoreVertical, Send, Mic, Paperclip, Camera, Smile, ArrowLeft, Check, CheckCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function WhatsAppSimulator({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<{ id: number, text: string, sender: 'me' | 'bot', time: string, image?: string }[]>([
    { id: 1, text: 'नमस्ते! मैं कृषि बंधु AI हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?', sender: 'bot', time: '10:00 AM' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    const newMsg = { id: Date.now(), text: inputText, sender: 'me' as const, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const reply = {
        id: Date.now() + 1,
        text: 'मैंने आपकी जानकारी देख ली है। मंडी में आज गेहूं का भाव ₹2450 है। क्या आप और कुछ जानना चाहते हैं?',
        sender: 'bot' as const,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const simulateImageUpload = () => {
    const newMsg = { 
      id: Date.now(), 
      text: '', 
      sender: 'me' as const, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400'
    };
    setMessages(prev => [...prev, newMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const reply = {
        id: Date.now() + 1,
        text: 'इस फोटो में फसल में "Leaf Rust" बीमारी दिख रही है। कृपया 5% नीम के तेल का छिड़काव करें।',
        sender: 'bot' as const,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, reply]);
    }, 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.95 }}
      className="fixed bottom-4 right-4 md:bottom-10 md:right-10 w-[90vw] md:w-[400px] h-[80vh] md:h-[600px] bg-[#ece5dd] rounded-[30px] shadow-2xl overflow-hidden flex flex-col z-50 border border-emerald-500/20"
      style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundSize: 'cover' }}
    >
      {/* Header */}
      <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-md z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors md:hidden">
            <ArrowLeft size={20} />
          </button>
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-white/20">
            <img src="/krishi-logo.png" alt="Krishi" className="w-full h-full object-cover" onError={(e) => e.currentTarget.src = 'https://ui-avatars.com/api/?name=K+B&background=10b981&color=fff'} />
          </div>
          <div>
            <div className="font-bold text-base">Krishi Bandhu AI</div>
            <div className="text-[10px] text-white/80 font-medium">Online</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-white/90">
          <Video size={20} className="cursor-pointer hover:text-white" />
          <Phone size={18} className="cursor-pointer hover:text-white" />
          <div className="md:block hidden">
            <button onClick={onClose} className="hover:bg-white/10 p-1 rounded-full transition-colors">
               <ArrowLeft size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 z-10 flex flex-col">
        <div className="flex justify-center mb-4">
          <div className="bg-[#e1f3fb] text-[#4a5568] text-xs px-3 py-1.5 rounded-lg shadow-sm">
            TODAY
          </div>
        </div>
        
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-xl px-3 py-2 shadow-sm relative group ${msg.sender === 'me' ? 'bg-[#dcf8c6] rounded-tr-sm' : 'bg-white rounded-tl-sm'}`}>
              {msg.image && (
                <img src={msg.image} alt="uploaded" className="w-full rounded-lg mb-2 cursor-pointer" />
              )}
              {msg.text && <div className="text-[15px] text-[#303030] leading-snug">{msg.text}</div>}
              
              <div className="text-[10px] text-gray-500 text-right mt-1 flex justify-end items-center gap-1">
                {msg.time}
                {msg.sender === 'me' && <CheckCheck size={14} className="text-[#34b7f1]" />}
              </div>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white rounded-xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-[#f0f0f0] flex items-end gap-2 z-10">
        <div className="bg-white rounded-full flex-1 flex items-end shadow-sm">
          <button className="p-3 text-gray-500 hover:text-gray-700">
            <Smile size={24} />
          </button>
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Type a message"
            className="flex-1 bg-transparent py-3.5 outline-none max-h-24 resize-none text-[15px]"
            rows={1}
          />
          <button onClick={simulateImageUpload} className="p-3 text-gray-500 hover:text-gray-700 relative group">
            <Paperclip size={22} className="-rotate-45" />
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">
              Test Image Upload
            </div>
          </button>
          <button className="p-3 text-gray-500 hover:text-gray-700">
            <Camera size={22} />
          </button>
        </div>
        
        {inputText.trim() ? (
          <button onClick={handleSend} className="w-12 h-12 bg-[#128c7e] rounded-full flex items-center justify-center text-white shadow-md hover:bg-[#075e54] transition-colors shrink-0">
            <Send size={20} className="ml-1" />
          </button>
        ) : (
          <button className="w-12 h-12 bg-[#128c7e] rounded-full flex items-center justify-center text-white shadow-md hover:bg-[#075e54] transition-colors shrink-0">
            <Mic size={24} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
