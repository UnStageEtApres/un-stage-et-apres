import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Simple static file serving - serve everything from out directory
app.use('/', express.static(path.join(__dirname, 'out'), {
  setHeaders: (res, filePath) => {
    // Set proper MIME types
    if (filePath.endsWith('.css')) {
      res.setHeader('Content-Type', 'text/css');
    } else if (filePath.endsWith('.js')) {
      res.setHeader('Content-Type', 'application/javascript');
    } else if (filePath.endsWith('.svg')) {
      res.setHeader('Content-Type', 'image/svg+xml');
    } else if (filePath.endsWith('.png')) {
      res.setHeader('Content-Type', 'image/png');
    } else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) {
      res.setHeader('Content-Type', 'image/jpeg');
    } else if (filePath.endsWith('.html')) {
      res.setHeader('Content-Type', 'text/html');
    }
    
    // Disable caching for development
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  }
}));

// Handle specific HTML routes (since static middleware handles most files)
app.get('/EnModeCarriere', (req, res) => {
  res.sendFile(path.join(__dirname, 'out', 'EnModeCarriere', 'index.html'));
});

app.get('/MentionLegale', (req, res) => {
  res.sendFile(path.join(__dirname, 'out', 'MentionLegale', 'index.html'));
});

// Catch-all for 404 (after static files are checked)
app.use((req, res) => {
  // Log the failed request for debugging
  console.log('404 for:', req.url);
  res.status(404).sendFile(path.join(__dirname, 'out', '404.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📁 Serving static files from: ${path.join(__dirname, 'out')}`);
  console.log(`🌐 Routes available:`);
  console.log(`   - http://localhost:${PORT}/`);
  console.log(`   - http://localhost:${PORT}/EnModeCarriere`);
  console.log(`   - http://localhost:${PORT}/MentionLegale`);
  console.log(`\n⏹️  Press Ctrl+C to stop the server`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 Server shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Server shutting down gracefully...');
  process.exit(0);
});