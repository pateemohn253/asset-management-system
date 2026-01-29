/**
 * Asset Management System - Backend Server
 * 
 * Node.js + Express API with Service-Oriented Architecture
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const assetRoutes = require('./routes/assetRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api', assetRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Asset Management API',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Start server
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 Asset Management System API');
  console.log('='.repeat(50));
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`📚 API Base: http://localhost:${PORT}/api`);
  console.log('='.repeat(50));
  console.log('📝 Available Endpoints:');
  console.log('   GET    /api/assets');
  console.log('   GET    /api/assets/:id');
  console.log('   POST   /api/assets');
  console.log('   PUT    /api/assets/:id');
  console.log('   DELETE /api/assets/:id');
  console.log('   GET    /api/assets/search?q=query');
  console.log('   GET    /api/assets/summary');
  console.log('   POST   /api/assets/auto-categorize');
  console.log('   GET    /api/assets/:id/depreciation-schedule');
  console.log('='.repeat(50));
});

module.exports = app;
