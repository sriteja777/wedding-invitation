# Firebase Deployment Guide

## Wedding Invitation Deployment

Your wedding invitation is now deployed to Firebase Hosting!

### 🌐 Live URLs
- **Main Site**: https://priyanka-sandeep.web.app
- **English Version**: https://priyanka-sandeep.web.app/en
- **Telugu Version**: https://priyanka-sandeep.web.app/te

### 🚀 Quick Deployment Commands

#### Deploy Everything
```bash
npm run deploy
```

#### Deploy Only Hosting (recommended)
```bash
npm run deploy:hosting
```

#### Manual Deployment Steps
```bash
# 1. Build the app
npm run build

# 2. Deploy to Firebase
firebase deploy --only hosting
```

### 📋 Firebase Configuration

The app is configured with:
- **Project ID**: gen-lang-client-0087290247
- **Site Name**: priyanka-sandeep
- **Build Directory**: dist (Vite output)
- **URL Routing**: Supports /en and /te routes
- **Cache Headers**: Optimized for static assets

### 🔄 Updating Content

1. **Edit wedding details** in `config.ts`
2. **Replace images**: 
   - Add new images to `public/images/` folder
   - Update image paths in `config.ts` (use `/images/filename.ext`)
   - Note: Images must be in `public/images/` to be included in build
3. **Run deployment command**:
   ```bash
   npm run deploy:hosting
   ```

### 📁 Image Management
- **Location**: Store images in `public/images/` folder
- **Referencing**: Use `/images/filename.ext` in config.ts
- **Supported formats**: .jpg, .png, .gif, .webp
- **Optimization**: Consider compressing images for faster loading

### 🌍 URL Structure
- `/` → Redirects to `/en` (English)
- `/en` → English version
- `/te` → Telugu version
- Any other URL → Redirects to English

### 📱 Sharing Links
- **For English guests**: Share `https://priyanka-sandeep.web.app/en`
- **For Telugu guests**: Share `https://priyanka-sandeep.web.app/te`
- **General link**: Share `https://priyanka-sandeep.web.app` (defaults to English)

### 🔧 Firebase Console
Access your project at: https://console.firebase.google.com/project/gen-lang-client-0087290247/overview

---

*Last updated: October 2025*