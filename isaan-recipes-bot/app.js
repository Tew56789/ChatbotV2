require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Import routes
const webhookRoutes = require('./routes/webhook.route');
const apiRoutes = require('./routes/api.route');

// Initialize Express app
const app = express();

// Middlewares
app.use(cors());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/webhook', webhookRoutes);
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.send('Isaan Recipes Bot API is running');
});

module.exports = app;
