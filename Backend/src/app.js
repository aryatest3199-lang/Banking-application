const express = require('express');
const app = express();

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header(
    'Access-Control-Allow-Methods',
    'GET,POST,PUT,DELETE,OPTIONS'
  );
  res.header(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization'
  );

  // ✅ Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// Custom middlewares
const requestLogger = require('./middlewares/requestLogger');
const errorHandler = require('./middlewares/error.middleware');



// ✅ Add this (simple custom CORS

// Built-in middleware
app.use(express.json());

// Custom logger
app.use(requestLogger);

// Routes
app.use('/api/users', require('./modules/user/user.routes'));

// Root
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handler (always last)
app.use(errorHandler);

module.exports = app;
