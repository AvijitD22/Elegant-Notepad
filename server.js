const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cron = require('node-cron');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
// const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/notepad-app';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://avijitd22:avijitd22@cluster0.2rll2j5.mongodb.net/';
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Import routes
const noteRoutes = require('./routes/notes');

// Use routes
app.use('/api/notes', noteRoutes);

// Auto-delete expired notes (runs every hour)
cron.schedule('0 * * * *', async () => {
  try {
    const Note = require('./models/Note');
    const result = await Note.deleteMany({
      expiresAt: { $lt: new Date() }
    });
    if (result.deletedCount > 0) {
      console.log(`Deleted ${result.deletedCount} expired notes`);
    }
  } catch (error) {
    console.error('Error deleting expired notes:', error);
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
