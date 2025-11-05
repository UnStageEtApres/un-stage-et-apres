import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'out' directory (Next.js static export)
app.use(express.static(path.join(__dirname, 'out')));

// Handle specific routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'out', 'index.html'));
});

app.get('/EnModeCarriere', (req, res) => {
  res.sendFile(path.join(__dirname, 'out', 'EnModeCarriere.html'));
});

app.get('/MentionLegale', (req, res) => {
  res.sendFile(path.join(__dirname, 'out', 'MentionLegale.html'));
});

// Handle 404 errors
app.use((req, res) => {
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