import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = process.env.PORT || 3000;

// Serve the built Vite output
app.use(express.static(join(__dirname, 'dist')));

// Resume served with a clean filename on download
app.get('/resume.pdf', (req, res) => {
  res.download(
    join(__dirname, 'dist', 'resume.pdf'),
    'Subramanian_Mayakkaruppan_Resume.pdf'
  );
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio live → http://localhost:${PORT}`);
});
