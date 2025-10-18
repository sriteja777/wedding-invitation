
import React from 'react';
import type { Language } from '../types';

interface LanguageSwitcherProps {
  language: Language;
  setLanguage: (language: Language) => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ language, setLanguage }) => {
  const baseClasses = "px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-300 shadow-md";
  const activeClasses = "bg-[#8D6E63] text-white";
  const inactiveClasses = "bg-white/80 text-[#5D4037] hover:bg-[#D7CCC8]";

  return (
    <div className="flex space-x-2 p-1 bg-white/50 backdrop-blur-sm rounded-full">
      <button 
        onClick={() => setLanguage('en')}
        className={`${baseClasses} ${language === 'en' ? activeClasses : inactiveClasses}`}
      >
        English
      </button>
      <button 
        onClick={() => setLanguage('te')}
        className={`${baseClasses} ${language === 'te' ? `${activeClasses} font-telugu` : `${inactiveClasses} font-telugu`}`}
      >
        తెలుగు
      </button>
    </div>
  );
};

export default LanguageSwitcher;
