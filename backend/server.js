const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
const studentRoutes = require('./routes/students');
app.use('/api/students', studentRoutes);

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/hostelDB')
  .then(() => console.log("MongoDB Connected..."))
  .catch(err => console.log(err));

// Start Server
app.listen(5000, () => console.log("Server running on port 5000"));