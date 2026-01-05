const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_PASSWORD = process.env.SECRET_PASSWORD || 'changeme123';

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// In-memory message storage
let messages = [];

// API Routes
app.get('/api/messages', (req, res) => {
  res.json(messages);
});

app.post('/api/messages', (req, res) => {
  const { message, password } = req.body;

  // Validate password
  if (password !== SECRET_PASSWORD) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  // Validate message
  if (!message || message.trim().length === 0) {
    return res.status(400).json({ error: 'Message cannot be empty' });
  }

  if (message.length > 500) {
    return res.status(400).json({ error: 'Message too long (max 500 characters)' });
  }

  // Create new message
  const newMessage = {
    id: Date.now(),
    text: message.trim(),
    timestamp: new Date().toISOString()
  };

  messages.unshift(newMessage);

  // Keep only last 100 messages
  if (messages.length > 100) {
    messages = messages.slice(0, 100);
  }

  res.status(201).json(newMessage);
});

app.delete('/api/messages/:id', (req, res) => {
  const { password } = req.body;
  const messageId = parseInt(req.params.id);

  // Validate password
  if (password !== SECRET_PASSWORD) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  const index = messages.findIndex(m => m.id === messageId);
  if (index === -1) {
    return res.status(404).json({ error: 'Message not found' });
  }

  messages.splice(index, 1);
  res.status(200).json({ success: true });
});

// Start server
app.listen(PORT, () => {
  console.log(`Message board server running on http://localhost:${PORT}`);
  console.log(`Secret password: ${SECRET_PASSWORD}`);
});
