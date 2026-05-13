import { create } from 'zustand';

interface UserProfile {
  name: string;
  location: string;
  language: string;
  farmingType: string;
  photoUrl?: string;
}

interface AppState {
  theme: 'light' | 'dark';
  language: string;
  user: UserProfile;
  notifications: any[];
  krishiPoints: number;
  toggleTheme: () => void;
  setLanguage: (lang: string) => void;
  updateUser: (user: Partial<UserProfile>) => void;
  addNotification: (notif: any) => void;
  clearNotifications: () => void;
  addPoints: (points: number) => void;
}

export const useStore = create<AppState>((set) => ({
  theme: 'light',
  language: 'hi',
  user: {
    name: 'किसान भाई',
    location: 'Bhopal, Madhya Pradesh',
    language: 'hi',
    farmingType: 'Organic Wheat',
  },
  notifications: [
    { id: 1, title: 'Rain Alert', message: 'Heavy rain expected tomorrow. Plan your irrigation.', type: 'warning' },
    { id: 2, title: 'Mandi Price', message: 'Wheat prices increased by ₹50 in Bhopal Mandi.', type: 'info' },
  ],
  krishiPoints: 150, // Starting bonus points
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  setLanguage: (lang) => set({ language: lang }),
  updateUser: (user) => set((state) => ({ user: { ...state.user, ...user } })),
  addNotification: (notif) => set((state) => ({ notifications: [notif, ...state.notifications] })),
  clearNotifications: () => set({ notifications: [] }),
  addPoints: (points) => set((state) => ({ krishiPoints: state.krishiPoints + points })),
}));
