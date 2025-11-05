# Déploiement sur o2switch

## ✅ Votre projet est prêt pour la production !

### Fichiers à uploader sur o2switch

Uploadez le contenu du dossier **`out/`** vers votre hébergement o2switch via FTP/SFTP.

### Configuration o2switch

1. **Connexion FTP/SFTP**
   - Utilisez FileZilla ou le gestionnaire de fichiers cPanel
   - Uploadez tout le contenu de `out/` vers le répertoire `public_html/` ou votre domaine

2. **Fichier .htaccess** (à créer dans public_html)
   ```apache
   # Activer la réécriture d'URL
   RewriteEngine On
   
   # Forcer HTTPS (recommandé)
   RewriteCond %{HTTPS} off
   RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   
   # Gérer les routes Next.js
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule ^(.*)$ /$1.html [L]
   
   # Support des URLs sans extension
   RewriteCond %{REQUEST_FILENAME}.html -f
   RewriteRule ^(.*)$ $1.html [L]
   ```

3. **Structure finale sur o2switch**
   ```
   public_html/
   ├── .htaccess (à créer)
   ├── index.html
   ├── 404.html
   ├── EnModeCarriere.html
   ├── MentionLegale.html
   ├── _next/ (dossier avec assets)
   └── ... (autres fichiers du dossier out/)
   ```

### Commandes pour rebuild

```bash
# Dans votre projet local
cd c:\Users\plavs\unstageetapre\un-stage-et-apres
npm run build
# Les fichiers statiques seront dans le dossier "out/"
```

### Vérifications avant déploiement ✓

- ✅ Build réussi sans erreurs
- ✅ Toutes les routes fonctionnent (/, /EnModeCarriere, /MentionLegale)
- ✅ Images et assets optimisés
- ✅ Code nettoyé (imports inutilisés supprimés)
- ✅ CSS nettoyé (classes inutilisées supprimées)
- ✅ Export statique configuré
- ✅ Responsive design fonctionnel
- ✅ Animations Framer Motion opérationnelles
- ✅ React Player configuré

### Technologies utilisées

- Next.js 16.0.1 (App Router)
- React 18.3.1
- Tailwind CSS 4
- Framer Motion
- React Player
- TypeScript

### Support

Pour toute mise à jour :
1. Modifier les fichiers sources
2. Lancer `npm run build`
3. Uploader le nouveau contenu de `out/` sur o2switch

---

**Note** : o2switch supporte parfaitement les sites statiques. Votre site sera rapide et performant !
