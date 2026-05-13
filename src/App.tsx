/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Registration from './pages/Registration';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import FutureFeatures from './pages/FutureFeatures';
import WeatherWidget from './components/WeatherWidget';
import MandiPrices from './components/MandiPrices';
import DiseaseDetector from './components/DiseaseDetector';
import VoiceAssistant from './components/VoiceAssistant';
import SoilAdvisor from './components/SoilAdvisor';
import DroneServices from './components/DroneServices';
import RewardsDashboard from './components/RewardsDashboard';
import B2BMarketplace from './components/B2BMarketplace';
import { useStore } from './store';

import './i18n';

export default function App() {
  const { theme } = useStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Handle initial connection test as required by Firebase instructions (if using firebase)
  // But we are using Zustand/Local state for this demo as requested for "smooth demo"

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Registration />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/weather" element={<WeatherWidget />} />
          <Route path="/market" element={<MandiPrices />} />
          <Route path="/disease" element={<DiseaseDetector />} />
          <Route path="/assistant" element={<VoiceAssistant />} />
          <Route path="/soil" element={<SoilAdvisor />} />
          <Route path="/drone" element={<DroneServices />} />
          <Route path="/rewards" element={<RewardsDashboard />} />
          <Route path="/marketplace" element={<B2BMarketplace />} />
          <Route path="/future" element={<FutureFeatures />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

