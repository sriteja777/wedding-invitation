import React, { useState, useEffect } from 'react';
import { Ganesha } from './icons/Ganesha';
import type { Language, WeddingData } from '../types';

interface GaneshaSplashProps {
  onFinished: () => void;
  language: Language;
  data: WeddingData;
}

const GaneshaSplash: React.FC<GaneshaSplashProps> = ({ onFinished, language, data }) => {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const isTelugu = language === 'te';

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000); // Time Ganesha is visible

    const finishTimer = setTimeout(() => {
      onFinished();
    }, 3000); // Total splash screen time (visible + fade out)

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinished]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8E1] transition-opacity duration-1000 ease-in-out ${
        isFadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <Ganesha className="w-[50rem] h-[50rem] max-w-[90%] text-[#8D6E63] mb-8" />
      <h2 className={`text-2xl md:text-3xl font-bold text-[#8D6E63] text-center px-4 ${isTelugu ? 'font-telugu' : ''}`}>
        {data.ganeshaBlessing[language]}
      </h2>
    </div>
  );
};

export default GaneshaSplash;