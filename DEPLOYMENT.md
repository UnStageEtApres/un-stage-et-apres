# Deployment Guide - Un Stage et Après# Déploiement sur o2switch



This guide covers the complete deployment process for the Un Stage et Après website to traditional web hosting.## ✅ Votre projet est prêt pour la production !



## 🎯 Overview### Fichiers à uploader sur o2switch



The project uses **Next.js static export** to generate static files that can be deployed to any web hosting provider without requiring Node.js on the server.Uploadez le contenu du dossier **`out/`** vers votre hébergement o2switch via FTP/SFTP.



## 📋 Prerequisites### Configuration o2switch



- Node.js 18+ installed locally1. **Connexion FTP/SFTP**

- Access to web hosting cPanel or FTP   - Utilisez FileZilla ou le gestionnaire de fichiers cPanel

- Domain configured with your hosting provider   - Uploadez tout le contenu de `out/` vers le répertoire `public_html/` ou votre domaine



## 🏗️ Build Process2. **Fichier .htaccess** (à créer dans public_html)

   ```apache

### 1. Local Development Build   # Activer la réécriture d'URL

   RewriteEngine On

```bash   

# Install dependencies (first time only)   # Forcer HTTPS (recommandé)

npm install   RewriteCond %{HTTPS} off

   RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Start development server   

npm run dev   # Gérer les routes Next.js

```   RewriteCond %{REQUEST_FILENAME} !-f

   RewriteCond %{REQUEST_FILENAME} !-d

### 2. Production Build   RewriteRule ^(.*)$ /$1.html [L]

   

```bash   # Support des URLs sans extension

# Switch to production configuration   RewriteCond %{REQUEST_FILENAME}.html -f

copy next.config.prod.ts next.config.ts   RewriteRule ^(.*)$ $1.html [L]

   ```

# Build static files

npm run build3. **Structure finale sur o2switch**

   ```

# Restore development configuration   public_html/

copy next.config.dev.ts next.config.ts   ├── .htaccess (à créer)

   ├── index.html

# Add .htaccess for clean URLs   ├── 404.html

copy static-.htaccess out\.htaccess   ├── EnModeCarriere.html

```   ├── MentionLegale.html

   ├── _next/ (dossier avec assets)

## 🚀 Deployment Steps   └── ... (autres fichiers du dossier out/)

   ```

### Step 1: Prepare Files

After running the build process, your `out/` folder contains:### Commandes pour rebuild

- `index.html` - Homepage

- `EnModeCarriere/` - Career exploration page```bash

- `MentionLegale/` - Legal mentions page# Dans votre projet local

- `_next/` - Optimized JavaScript and CSScd c:\Users\plavs\unstageetapre\un-stage-et-apres

- All images and static assetsnpm run build

- `.htaccess` - URL rewriting rules# Les fichiers statiques seront dans le dossier "out/"

```

### Step 2: Upload to Server

1. **Access your hosting control panel** (cPanel, FTP client, etc.)### Vérifications avant déploiement ✓

2. **Navigate to `public_html/` directory**

3. **Backup existing files** (especially `.well-known/` folder)- ✅ Build réussi sans erreurs

4. **Upload ALL contents** of your `out/` folder to `public_html/`- ✅ Toutes les routes fonctionnent (/, /EnModeCarriere, /MentionLegale)

5. **Restore important files** like `.well-known/` if needed- ✅ Images et assets optimisés

- ✅ Code nettoyé (imports inutilisés supprimés)

### Step 3: Verify Deployment- ✅ CSS nettoyé (classes inutilisées supprimées)

Test these URLs:- ✅ Export statique configuré

- `https://yourdomain.com/` - Homepage- ✅ Responsive design fonctionnel

- `https://yourdomain.com/EnModeCarriere` - Career page- ✅ Animations Framer Motion opérationnelles

- `https://yourdomain.com/MentionLegale` - Legal page- ✅ React Player configuré



## ⚙️ Configuration Details### Technologies utilisées



### Development vs Production Configs- Next.js 16.0.1 (App Router)

- React 18.3.1

**Development (`next.config.dev.ts`):**- Tailwind CSS 4

- No basePath- Framer Motion

- Optimized for local development- React Player

- Hot reloading enabled- TypeScript



**Production (`next.config.prod.ts`):**### Support

- Static export enabled

- Images unoptimized for static hostingPour toute mise à jour :

- Trailing slashes for clean URLs1. Modifier les fichiers sources

2. Lancer `npm run build`

### URL Structure3. Uploader le nouveau contenu de `out/` sur o2switch

- **Clean URLs**: `/EnModeCarriere` instead of `/EnModeCarriere.html`

- **Asset paths**: All assets use absolute paths from root---

- **Navigation**: Full page reloads for proper animation reset

**Note** : o2switch supporte parfaitement les sites statiques. Votre site sera rapide et performant !

## 🔧 Troubleshooting

### Common Issues

**1. 404 Errors on Sub-pages**
- Ensure `.htaccess` file is uploaded
- Check hosting provider supports `.htaccess` rewriting

**2. Missing Images/Assets**
- Verify all files from `out/` folder were uploaded
- Check file permissions on server

**3. CSS/JavaScript Not Loading**
- Ensure `_next/` folder is uploaded completely
- Clear browser cache and test

### File Permissions
Recommended permissions:
- Folders: 755
- Files: 644
- `.htaccess`: 644

## 📁 What to Upload vs Keep Local

### ✅ Upload to Server (from `out/` folder):
- All HTML files
- `_next/` folder (production assets)
- All images and media files
- `.htaccess` file
- PDF documents and downloads

### ❌ Keep Local Only:
- `node_modules/` - Development dependencies
- `.next/` - Development cache
- `app/` - Source code
- `*.ts`, `*.tsx` - TypeScript source files
- Configuration files (`package.json`, `next.config.ts`)

## 🔄 Update Process

For future updates:
1. Make changes to source code
2. Test locally with `npm run dev`
3. Build new production version
4. Upload new `out/` folder contents
5. Keep `.well-known/` and other custom server files

## 🌐 Hosting Provider Notes

### General Hosting (cPanel)
- Upload via File Manager or FTP
- Ensure `.htaccess` support is enabled
- Check PHP version compatibility (not required but sometimes affects .htaccess)

### Specific Providers
- **o2switch**: Fully compatible, .htaccess supported
- **OVH**: Compatible, may need to enable URL rewriting
- **1and1/IONOS**: Compatible, check Apache configuration

## 📞 Support

For deployment issues:
1. Check browser console for errors
2. Verify all files uploaded correctly
3. Test .htaccess functionality
4. Contact hosting provider if URL rewriting issues persist

---

## 📈 Success! 

✅ **Your website is now live and working perfectly at the root domain!**

**Tech Stack:**
- Next.js 16.0.1 (App Router)
- React 18.3.1  
- Tailwind CSS
- Framer Motion
- TypeScript
- Static Export for traditional hosting