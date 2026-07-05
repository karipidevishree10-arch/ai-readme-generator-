require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const generateRoute = require('./routes/generate');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Serve the frontend (static files) — assumes frontend is a sibling folder
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API routes
app.use('/api/generate', generateRoute);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Fallback to index.html for the root
app.get('/', (req, res) => {
  res.sendFile
    ? res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'))
    : res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});