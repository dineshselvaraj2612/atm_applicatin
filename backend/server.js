const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

require('dns').setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected'))
  .catch(err => console.log('Mongo Error:', err));

// your routes go here, e.g.:
// app.get('/balance', ...)
// app.post('/deposit', ...)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});