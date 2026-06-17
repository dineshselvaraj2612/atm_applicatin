const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

require('dns').setServers(['8.8.8.8', '8.8.4.4']);   // ← add this line

// ... other code ...

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected'))
  .catch(err => console.log('Mongo Error:', err));