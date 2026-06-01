const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// TODO: Add authentication routes
app.post('/api/auth/register', (req, res) => {
  // User registration endpoint
  res.json({ message: 'Registration endpoint' });
});

app.post('/api/auth/login', (req, res) => {
  // User login endpoint
  res.json({ message: 'Login endpoint' });
});

// TODO: Add paper management routes
app.get('/api/papers', (req, res) => {
  // Get all papers
  res.json({ papers: [] });
});

app.post('/api/papers', (req, res) => {
  // Submit a new paper
  res.json({ message: 'Paper submitted' });
});

app.get('/api/papers/:paperId', (req, res) => {
  // Get paper details
  res.json({ paper: {} });
});

// TODO: Add review routes
app.get('/api/reviews/:paperId', (req, res) => {
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);

