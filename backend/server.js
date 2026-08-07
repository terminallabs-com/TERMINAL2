const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const {
  handleContactSubmission,
  handleJoinUsSubmission,
  handleExcelDownload,
} = require('./src/controllers/submissionController');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & CORS Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'Terminal Labs Express Backend', port: PORT });
});

// API Routes
app.post('/api/contact', handleContactSubmission);
app.post('/api/join-us', handleJoinUsSubmission);
app.get('/api/download-excel', handleExcelDownload);

app.listen(PORT, () => {
  console.log(`🚀 Terminal Labs Express Backend Server running on port ${PORT}`);
});
