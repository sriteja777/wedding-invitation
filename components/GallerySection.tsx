import React from 'react';
import type { Language, WeddingData } from '../types';
import { FloralSeparator } from './icons/FloralSeparator';

interface GallerySectionProps {
  language: Language;
  data: WeddingData;
}

const GallerySection: React.FC<GallerySectionProps> = ({ language, data }) => {
  const isTelugu = language === 'te';
  
  // Simple check for gallery images
  if (!data.images.galleryImages || data.images.galleryImages.length === 0) {
    return null;
  }

  const imageCount = data.images.galleryImages.length;

  return (
    <section className="mt-2 mb-8">
      {imageCount === 1 ? (
        // Single image: center it with larger size and no title
        <div className="flex justify-center">
          <img 
            src={data.images.galleryImages[0].src}
            alt={data.images.galleryImages[0].alt}
            className="max-w-4xl w-full h-auto object-contain transform  transition-transform duration-300 ease-in-out"
            loading="lazy"
          />
        </div>
      ) : (
        // Multiple images: show title and use masonry layout
        <>
          <h2 className={`text-4xl font-bold mb-8 ${isTelugu ? 'font-telugu' : ''}`}>
            {data.galleryTitle[language]}
          </h2>
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {data.images.galleryImages.map((image, index) => (
              <img 
                key={index}
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-contain transform hover:scale-105 transition-transform duration-300 ease-in-out"
                loading="lazy"
              />
            ))}
          </div>
        </>
      )}
      <FloralSeparator className="w-64 mx-auto my-12 text-[#8D6E63]" />
    </section>
  );
};

export default GallerySection;