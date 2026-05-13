import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  BarChart2, 
  MapPin, 
  User, 
  Settings, 
  Bell, 
  Menu, 
  X, 
  Languages, 
  Moon, 
  Sun,
  LayoutDashboard,
  CloudSun,
  ShieldCheck,
  TrendingUp,
  Droplets,
  MessageSquare,
  Rocket,
  Plane,
  ShoppingBag,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import WhatsAppSimulator from './WhatsAppSimulator';

export default function Layout() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [showWhatsApp, setShowWhatsApp] = React.useState(false);
  const { theme, toggleTheme, language, setLanguage, user, notifications } = useStore();

  const menuItems = [
    { label: t('dashboard'), icon: LayoutDashboard, path: '/dashboard' },
    { label: t('weather'), icon: CloudSun, path: '/weather' },
    { label: t('disease'), icon: ShieldCheck, path: '/disease' },
    { label: t('market'), icon: TrendingUp, path: '/market' },
    { label: t('soil'), icon: SoilIcon, path: '/soil' },
    { label: t('voice_assistant'), icon: MessageSquare, path: '/assistant' },
    { label: language === 'hi' ? 'ड्रोन सर्विस' : 'Drone Services', icon: Plane, path: '/drone' },
    { label: 'Marketplace', icon: ShoppingBag, path: '/marketplace' },
    { label: 'Krishi Rewards', icon: Trophy, path: '/rewards' },
    { label: t('future'), icon: Rocket, path: '/future' },
  ];

  function SoilIcon(props: any) {
    return <Droplets {...props} />;
  }

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLanguage(lng);
  };

  const navItemClass = (path: string) => cn(
    "flex items-center gap-3 p-4 rounded-xl font-bold transition-all group",
    location.pathname === path 
      ? "bg-primary text-white shadow-lg shadow-primary/30" 
      : "text-emerald-800/70 dark:text-emerald-400/70 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-primary"
  );

  return (
    <div className={cn("min-h-screen flex flex-col transition-colors", theme === 'dark' ? "dark bg-[#08120D]" : "bg-[#F0F4F1]")}>
      {/* Header */}
      <header className="h-16 sticky top-0 z-50 bg-white dark:bg-[#0C1A13] border-b border-emerald-100 dark:border-emerald-900/30 px-4 md:px-8 flex items-center shadow-sm">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform text-white">
              <Sprout size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-emerald-900 dark:text-emerald-50">{t('app_name')}</h1>
              <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 -mt-1 opacity-80 uppercase tracking-tighter">किसानों का सच्चा डिजिटल साथी</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 bg-[#0b1a13]/60 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 shadow-inner">
              <Languages size={16} className="text-emerald-400" />
              <select 
                value={language} 
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-transparent text-xs font-black text-white border-none focus:ring-0 cursor-pointer uppercase tracking-widest outline-none"
              >
                <option value="hi" className="bg-[#0b1a13] text-emerald-400">हिंदी</option>
                <option value="en" className="bg-[#0b1a13] text-emerald-400">English</option>
                <option value="mr" className="bg-[#0b1a13] text-emerald-400">Marathi</option>
                <option value="pa" className="bg-[#0b1a13] text-emerald-400">Punjabi</option>
                <option value="gu" className="bg-[#0b1a13] text-emerald-400">Gujarati</option>
              </select>
            </div>
            
            <button onClick={toggleTheme} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 transition-all">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <div className="relative">
              <Bell size={20} className="text-slate-600 dark:text-slate-400" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
              )}
            </div>

            <Link to="/profile" className="flex items-center gap-3 pl-6 border-l border-emerald-100 dark:border-emerald-900/30 hover:opacity-80">
              <div className="text-right">
                <div className="text-xs font-bold text-emerald-600/70">{t('hi')},</div>
                <div className="text-sm font-black text-emerald-950 dark:text-emerald-50">{user.name}</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/30 border-2 border-primary overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} alt="Profile" />
              </div>
            </Link>
          </div>

          <button className="md:hidden p-2 text-emerald-700 dark:text-emerald-400" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full">
        {/* Sidebar Desktop */}
        <aside className="hidden md:flex flex-col w-72 p-6 space-y-2 border-r border-emerald-100 dark:border-emerald-900/30">
          {menuItems.map((item) => (
            <Link key={item.path} to={item.path} className={navItemClass(item.path)}>
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
          
          <div className="mt-auto pt-8 border-t border-emerald-100 dark:border-emerald-900/30">
             <Link to="/" className="w-full flex items-center gap-3 p-4 rounded-xl font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all">
                <Settings size={20} />
                {t('logout')}
             </Link>
          </div>
        </aside>

        {/* Mobile Navigation Sidebar */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                onClick={() => setIsSidebarOpen(false)}
              />
              <motion.aside 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 w-80 bg-white dark:bg-slate-900 z-[101] p-6 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                      <Sprout className="text-white" size={24} />
                    </div>
                    <h2 className="text-2xl font-black text-primary">{t('app_name')}</h2>
                  </div>
                  <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-100 rounded-lg">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  {menuItems.map((item) => (
                    <Link 
                      key={item.path} 
                      to={item.path} 
                      className={navItemClass(item.path)}
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      <item.icon size={20} />
                      {item.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
                   <div className="flex items-center justify-between p-4 px-2">
                      <span className="font-bold">{theme === 'light' ? 'रात का मोड' : 'दिन का मोड'}</span>
                      <button onClick={toggleTheme} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                      </button>
                   </div>
                   <Link to="/" onClick={() => setIsSidebarOpen(false)} className="w-full flex items-center gap-3 p-4 rounded-xl font-bold text-red-500 hover:bg-red-50 mt-4">
                      <Settings size={20} />
                      {t('logout')}
                   </Link>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>

      {/* Footer Mobile Mini Nav */}
      <footer className="md:hidden sticky bottom-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex justify-around p-3 pb-6">
        <Link to="/dashboard" className={cn("p-2 rounded-xl", location.pathname === '/dashboard' ? "text-primary" : "text-slate-400")}>
          <LayoutDashboard size={24} />
        </Link>
        <Link to="/weather" className={cn("p-2 rounded-xl", location.pathname === '/weather' ? "text-primary" : "text-slate-400")}>
          <CloudSun size={24} />
        </Link>
        <Link to="/assistant" className={cn("p-2 rounded-xl scale-125 bg-primary text-white -translate-y-4 shadow-xl shadow-primary/40")}>
          <MessageSquare size={24} />
        </Link>
        <Link to="/market" className={cn("p-2 rounded-xl", location.pathname === '/market' ? "text-primary" : "text-slate-400")}>
          <TrendingUp size={24} />
        </Link>
        <Link to="/drone" className={cn("p-2 rounded-xl", location.pathname === '/drone' ? "text-primary" : "text-slate-400")}>
          <Plane size={24} />
        </Link>
        <Link to="/profile" className={cn("p-2 rounded-xl", location.pathname === '/profile' ? "text-primary" : "text-slate-400")}>
          <User size={24} />
        </Link>
      </footer>

      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => setShowWhatsApp(true)}
        className="fixed bottom-24 right-4 md:bottom-10 md:right-10 z-[60] w-14 h-14 bg-[#25D366] rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform cursor-pointer border-2 border-white/20"
      >
        <MessageSquare className="text-white" fill="currentColor" size={28} />
      </button>

      {/* WhatsApp Simulator Modal */}
      <AnimatePresence>
        {showWhatsApp && <WhatsAppSimulator onClose={() => setShowWhatsApp(false)} />}
      </AnimatePresence>
    </div>
  );
}

function Sprout(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5 8-6.4 8-12" />
      <path d="M10 3c4.5 2.5 6 6.4 6 12" />
      <path d="M10 20c-5.5-2.5-8-6.4-8-12" />
      <path d="M10 3c-4.5 2.5-6 6.4-6 12" />
      <path d="M10 20V3" />
    </svg>
  );
}
