
import React from 'react';
import type { Language, WeddingData, Event } from '../types';

// EventCard component defined within the same file for locality
const EventCard: React.FC<{ event: Event; language: Language; isMainEvent?: boolean }> = ({ event, language, isMainEvent = false }) => {
    const isTelugu = language === 'te';
    
    const cardClasses = isMainEvent
        ? "bg-gradient-to-br from-[#BF360C]/20 to-[#D84315]/15 backdrop-blur-sm rounded-lg shadow-xl p-8 text-center transform hover:scale-105 transition-transform duration-300 border-2 border-[#BF360C]/50 ring-2 ring-[#BF360C]/30"
        : "bg-[#8D6E63]/10 backdrop-blur-sm rounded-lg shadow-lg p-6 text-left transform hover:scale-105 transition-transform duration-300 border border-[#D7CCC8]/50";
    
    const titleClasses = isMainEvent
        ? `text-4xl font-bold text-[#BF360C] mb-3 ${isTelugu ? 'font-telugu' : 'font-semibold'}`
        : `text-2xl font-bold text-[#BF360C] mb-2 ${isTelugu ? 'font-telugu' : 'font-semibold'}`;
    
    return (
        <div className={cardClasses}>
            <h3 className={titleClasses}>
                {event.name[language]}
            </h3>
            <p className={`${isMainEvent ? 'text-lg' : 'text-md'} font-semibold text-[#5D4037] ${isTelugu ? 'font-telugu' : ''}`}>
                {event.date[language]}
            </p>
            <p className={`${isMainEvent ? 'text-lg' : 'text-md'} text-[#5D4037] mb-4`}>{event.time}</p>
            <div className={`border-t border-[#D7CCC8] pt-4 ${isMainEvent ? 'mt-6' : ''}`}>
                <p className={`font-bold text-[#5D4037] ${isMainEvent ? 'text-lg' : ''}`}>{event.venue.name}</p>
                <p className={`text-sm text-[#5D4037] ${isMainEvent ? 'text-base' : ''}`}>{event.venue.address}</p>
                <a 
                    href={event.venue.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-4 py-2 bg-[#BF360C] text-white text-sm font-bold rounded-full hover:bg-[#A12F0A] transition-colors duration-300 shadow-md"
                >
                    View on Map
                </a>
            </div>
        </div>
    );
};


interface EventsSectionProps {
  language: Language;
  data: WeddingData;
}

const EventsSection: React.FC<EventsSectionProps> = ({ language, data }) => {
  const isTelugu = language === 'te';
  
  // Separate main event from other events
  const mainEvent = data.events.find(event => 
    event.name.en.toLowerCase().includes('wedding ceremony') || 
    event.name.te.includes('కళ్యాణం')
  );
  
  const otherEvents = data.events.filter(event => 
    !event.name.en.toLowerCase().includes('wedding ceremony') && 
    !event.name.te.includes('కళ్యాణం')
  );
  
  return (
    <section className="my-16">
      <h2 className={`text-4xl font-bold mb-8 ${isTelugu ? 'font-telugu' : ''}`}>
        {data.eventsTitle[language]}
      </h2>
      
      {/* Other events in grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {otherEvents.map((event, index) => (
          <EventCard 
            key={index} 
            event={event} 
            language={language} 
            isMainEvent={false}
          />
        ))}
      </div>
      
      {/* Main wedding ceremony spanning full width */}
      {mainEvent && (
        <div className="w-full">
          <EventCard 
            event={mainEvent} 
            language={language} 
            isMainEvent={true}
          />
        </div>
      )}
    </section>
  );
};

export default EventsSection;
