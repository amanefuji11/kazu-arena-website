const express = require('express');
const path = require('path');
require('../database/db');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', require('./routes'));
app.use('/api/matches', require('./routes/matches'));

app.use('/api', require('./routes/contact'));
app.get('/', (_req, res) => {
  res.json({ name: 'KAZU ARENA API', status: 'starter', message: 'API is running.' });
});

app.listen(PORT, () => {
  console.log(`KAZU ARENA API running at http://localhost:${PORT}`);
});
