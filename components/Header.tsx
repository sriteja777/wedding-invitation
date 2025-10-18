import React from 'react';
import type { Language, WeddingData } from '../types';

interface HeaderProps {
  language: Language;
  data: WeddingData;
}

const Header: React.FC<HeaderProps> = ({ language, data }) => {
  const title = data.mainTitle[language];
  const surname = data.familySurname[language];
  
  // Function to render highlighted title with dynamic sizing
  const renderHighlightedTitle = () => {
    // Split the title using the configurable surname
    const parts = title.split(surname);
    
    if (parts.length === 2) {
      return (
        <div className="flex flex-col min-[400px]:flex-row min-[400px]:gap-1 sm:gap-2 items-center">
          <span className="text-[#BF360C]">{surname}</span>
          <span className="uppercase">{parts[1].trim()}</span>
        </div>
      );
    }
    
    // Fallback to regular title if splitting fails
    return <span className="uppercase">{title}</span>;
  };

  return (
    <header className="flex flex-col items-center mb-6">
      <h1 className={`font-bold tracking-wider text-center ${language === 'te' ? 'font-telugu' : 'font-semibold'} 
        text-2xl min-[400px]:text-2xl min-[500px]:text-3xl sm:text-3xl md:text-4xl lg:text-4xl`}>
        {renderHighlightedTitle()}
      </h1>
    </header>
  );
};

export default Header;