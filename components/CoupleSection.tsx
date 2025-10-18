
import React from 'react';
import type { Language, WeddingData } from '../types';
import { FloralSeparator } from './icons/FloralSeparator';

interface CoupleSectionProps {
  language: Language;
  data: WeddingData;
}

const CoupleSection: React.FC<CoupleSectionProps> = ({ language, data }) => {
  const isTelugu = language === 'te';

  return (
    <section className="my-12">
      <p className={`text-lg md:text-xl mb-6 ${isTelugu ? 'font-telugu' : ''}`}>
        {data.invitationLine[language]}
      </p>
      
      <div className="flex flex-col md:flex-row justify-center items-center my-8 text-[#BF360C]">
        <div className="text-center md:text-right md:w-2/5">
          <h2 className="text-6xl font-tangerine">{data.bride.name}</h2>
          <p className={`mt-2 text-sm text-[#5D4037] ${isTelugu ? 'font-telugu' : ''}`}>
            {data.bride.parents[language]}
          </p>
        </div>
        
        <div className={`mx-4 my-4 md:my-0 text-[#8D6E63] tracking-wider ${
          isTelugu 
            ? 'text-2xl font-telugu font-bold' 
            : 'text-5xl font-tangerine'
        }`}>
          {data.wedsText[language]}
        </div>
        
        <div className="text-center md:text-left md:w-2/5">
          <h2 className="text-6xl font-tangerine">{data.groom.name}</h2>
          <p className={`mt-2 text-sm text-[#5D4037] ${isTelugu ? 'font-telugu' : ''}`}>
            {data.groom.parents[language]}
          </p>
        </div>
      </div>
      
      {/* Prominent Wedding Date Display */}
      <div className="my-8">
        <div className="bg-[#8D6E63]/10 backdrop-blur-sm border-2 border-[#BF360C]/30 rounded-lg py-4 px-8 shadow-lg inline-block">
          <p className={`text-2xl md:text-3xl font-bold text-[#BF360C] text-center ${isTelugu ? 'font-telugu' : ''}`}>
            {data.weddingDate[language]}
          </p>
        </div>
      </div>
      
      <FloralSeparator className="w-64 mx-auto my-8 text-[#8D6E63]" />
    </section>
  );
};

export default CoupleSection;
