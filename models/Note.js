const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    default: 'Untitled Note'
  },
  content: {
    type: String,
    default: ''
  },
  uniqueId: {
    type: String,
    default: () => uuidv4(),
    unique: true,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
noteSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Static method to create expiration date
noteSchema.statics.createExpirationDate = function(expirationDays) {
  const now = new Date();
  return new Date(now.getTime() + (expirationDays * 24 * 60 * 60 * 1000));
};

module.exports = mongoose.model('Note', noteSchema);
