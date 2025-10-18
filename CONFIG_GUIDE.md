# Wedding Invitation Configuration Guide

This wedding invitation template is fully configurable for any couple. Simply update the `config.ts` file with your details.

## 🔧 Quick Setup for New Couples

### 1. Family Information
```typescript
familySurname: {
  en: "YourFamily's",        // English: "Smith's", "Patel's", etc.
  te: "మీ కుటుంబం"          // Telugu: Family name in Telugu script
},
```

### 2. Couple Details
```typescript
groom: {
  name: "Groom Name",
  parents: {
    en: "Son of Smt. & Sri. Parents Names",
    te: "తెలుగు లో తల్లిదండ్రుల పేర్లు"
  }
},
bride: {
  name: "Bride Name", 
  parents: {
    en: "Daughter of Smt. & Sri. Parents Names",
    te: "తెలుగు లో తల్లిదండ్రుల పేర్లు"
  }
},
```

### 3. Wedding Details
```typescript
weddingDate: {
  en: "Day, Date Month Year",
  te: "తెలుగు లో తేదీ"
},
```

### 4. Events Configuration
```typescript
events: [
  {
    name: { en: "Event Name", te: "తెలుగు పేరు" },
    date: { en: "Date in English", te: "తెలుగు లో తేదీ" },
    time: "Time",
    venue: {
      name: "Venue Name",
      address: "Full Address",
      googleMapsLink: "https://maps.google.com/..."
    }
  }
]
```

### 5. Images Setup
```typescript
images: {
  galleryImages: [
    { src: "/images/couple-photo.jpg", alt: "Description" }
  ]
}
```

**Important**: Place your images in the `public/images/` folder!

## 🎨 Customization Options

### Colors
The template uses these main colors:
- **Primary Red**: `#BF360C` (surname, titles, buttons)
- **Brown Text**: `#5D4037` (main text)
- **Light Brown**: `#8D6E63` (accents, separators)
- **Background**: `#FFF8E1` (cream background)

### Typography
- **English**: Cormorant Garamond (serif)
- **Telugu**: Noto Sans Telugu
- **Decorative**: Tangerine (for couple names)

### Features
- ✅ Bilingual support (English/Telugu)
- ✅ URL routing (`/en` and `/te`)
- ✅ Responsive design
- ✅ Ganesha blessing splash screen
- ✅ Highlighted family surname
- ✅ Event highlighting (main wedding ceremony)
- ✅ Google Maps integration
- ✅ Social media sharing optimized

## 🚀 Deployment

1. **Update config.ts** with your details
2. **Add your images** to `public/images/`
3. **Build and deploy**:
   ```bash
   npm run deploy:hosting
   ```

## 📝 Template Structure

```
wedding-invitation/
├── config.ts              # 🔥 Main configuration file
├── components/
│   ├── Header.tsx         # Title with highlighted surname
│   ├── CoupleSection.tsx  # Couple names and date
│   ├── GallerySection.tsx # Photo gallery
│   ├── EventsSection.tsx  # Wedding ceremonies
│   └── ...
├── public/images/         # 📸 Your wedding photos
└── types.ts              # TypeScript interfaces
```

## 🌍 Multi-Language Support

The template automatically:
- Switches fonts based on language
- Updates page titles
- Maintains URL routing (`/en`, `/te`)
- Supports right-to-left text where needed

---

*This template is designed to be easily customizable for any Telugu/South Indian wedding while maintaining professional design and functionality.*