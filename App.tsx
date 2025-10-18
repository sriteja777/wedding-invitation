import React, { useState, useEffect } from 'react';
import type { Language } from './types';
import { weddingData } from './config';
import LanguageSwitcher from './components/LanguageSwitcher';
import Header from './components/Header';
import CoupleSection from './components/CoupleSection';
import GallerySection from './components/GallerySection';
import EventsSection from './components/EventsSection';
import Footer from './components/Footer';
import GaneshaSplash from './components/GaneshaSplash';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [showSplash, setShowSplash] = useState(true);
  const [isContentLoaded, setIsContentLoaded] = useState(false);

  // URL-based language routing
  useEffect(() => {
    const path = window.location.pathname;
    const urlLanguage = path === '/te' ? 'te' : 'en';
    setLanguage(urlLanguage);
    
    // Update URL if needed (for default case)
    if (path !== '/en' && path !== '/te') {
      window.history.replaceState({}, '', '/en');
    }
  }, []);

  // Update page title based on language
  useEffect(() => {
    const title = language === 'te' 
      ? 'ప్రియాంక & సందీప్ - వివాహ ఆహ్వానం'
      : 'Priyanka & Sandeep - Wedding Invitation';
    document.title = title;
  }, [language]);

  // Handle language changes and update URL
  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    window.history.pushState({}, '', `/${newLanguage}`);
  };

  // Handle browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const urlLanguage = path === '/te' ? 'te' : 'en';
      setLanguage(urlLanguage);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSplashFinish = () => {
    setShowSplash(false);
    // Use a short timeout to allow the splash to fade out before content fades in
    setTimeout(() => setIsContentLoaded(true), 50); 
  };
  
  // Prevent scrolling when splash is visible
  useEffect(() => {
    if (showSplash) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [showSplash]);

  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed" style={{backgroundImage: "url('https://www.toptal.com/designers/subtlepatterns/uploads/paisley.png')"}}>
      {showSplash && <GaneshaSplash onFinished={handleSplashFinish} language={language} data={weddingData} />}
      <div className={`relative min-h-screen bg-gradient-to-t from-[#FFF8E1] via-[#FFF8E1]/90 to-transparent transition-opacity duration-1000 ease-in ${isContentLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 z-20">
            <LanguageSwitcher language={language} setLanguage={handleLanguageChange} />
        </div>
        
        <main className="container mx-auto max-w-4xl p-4 sm:p-8 pt-24 sm:pt-20 md:pt-12 text-center text-[#5D4037]">
            <Header language={language} data={weddingData} />
            <CoupleSection language={language} data={weddingData} />
            <GallerySection language={language} data={weddingData} />
            <EventsSection language={language} data={weddingData} />
            <Footer language={language} data={weddingData} />
        </main>
      </div>
    </div>
  );
}

export default App;