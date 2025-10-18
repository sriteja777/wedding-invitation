
import React from 'react';
import type { Language, WeddingData } from '../types';
import { FloralSeparator } from './icons/FloralSeparator';


interface FooterProps {
  language: Language;
  data: WeddingData;
}

const Footer: React.FC<FooterProps> = ({ language, data }) => {
  const isTelugu = language === 'te';
  return (
    <footer className="mt-12 py-8 border-t-2 border-dashed border-[#8D6E63]/50">
      <FloralSeparator className="w-48 mx-auto mb-6 text-[#8D6E63]" />
      <p className={`text-lg text-center ${isTelugu ? 'font-telugu' : ''}`}>
        {data.compliments[language]}
      </p>
    </footer>
  );
};

export default Footer;
