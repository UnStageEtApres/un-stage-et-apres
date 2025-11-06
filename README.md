# Un Stage et Après - Website

A modern, responsive website built with Next.js for the "Un Stage et Après" career guidance platform.

## 🎯 Project Overview

This website provides career guidance resources, tools, and services for students and professionals. It features:

- **Interactive career exploration tools**
- **Educational resources and workshops**
- **Professional networking opportunities**
- **Animated user interface with smooth transitions**
- **Responsive design for all devices**

## 🚀 Tech Stack

- **Framework**: Next.js 16.0.1 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Visibility Detection**: react-intersection-observer
- **Deployment**: Static export for traditional hosting

## 📦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd un-stage-et-apres
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Build & Deployment

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server locally
```

### Production Deployment

This project uses **static export** for deployment to traditional web hosting:

1. **Build for production:**
```bash
# Switch to production config
copy next.config.prod.ts next.config.ts
npm run build
# Restore development config  
copy next.config.dev.ts next.config.ts
```

2. **Deploy static files:**
```bash
# Copy .htaccess for clean URLs
copy static-.htaccess out\.htaccess
```

3. **Upload to server:**
   - Upload all contents of `out/` folder to your `public_html/`
   - Ensure `.htaccess` is included for clean URLs

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── components/         # Reusable components
│   │   ├── ActionEnDeux/   # Two-action components
│   │   ├── EnModeCarriere/ # Career mode features
│   │   └── Outils/         # Tools and utilities
│   ├── EnModeCarriere/     # Career exploration page
│   └── MentionLegale/      # Legal mentions page
├── public/                 # Static assets
├── out/                    # Production build output
├── next.config.dev.ts      # Development configuration
├── next.config.prod.ts     # Production configuration
└── static-.htaccess        # Apache URL rewriting rules
```

## ✨ Key Features

### Animations & Interactions
- Smooth page transitions with Framer Motion
- Visibility-based animations that retrigger on navigation
- Responsive hover effects and micro-interactions

### Navigation
- Clean URLs with .htaccess rewriting
- Full page reloads for proper animation reset
- Mobile-responsive navigation menu

### Performance
- Static export for fast loading
- Optimized images and assets
- Minimal JavaScript bundle

## 🔧 Configuration

### Development vs Production
- **Development**: Clean config without basePath
- **Production**: Optimized for static hosting with proper asset paths

### Environment-Specific Settings
The project automatically handles development and production differences through configuration files.

## 🌐 Pages

- **/** - Homepage with introduction and overview
- **/EnModeCarriere** - Interactive career exploration tools
- **/MentionLegale** - Legal information and terms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software for Un Stage et Après platform.

## 📞 Support

For technical support or questions about deployment, please refer to the DEPLOYMENT.md file.
