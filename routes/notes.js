const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// Create a new note
router.post('/', async (req, res) => {
  try {
    const { title, content, expirationDays } = req.body;
    
    // Validate expiration days
    const validExpirationDays = [1, 7, 30];
    if (!validExpirationDays.includes(expirationDays)) {
      return res.status(400).json({ 
        error: 'Invalid expiration period. Must be 1, 7, or 30 days.' 
      });
    }

    const expiresAt = Note.createExpirationDate(expirationDays);
    
    const note = new Note({
      title: title || 'Untitled Note',
      content: content || '',
      expiresAt
    });

    await note.save();
    
    res.status(201).json({
      message: 'Note created successfully',
      note: {
        id: note._id,
        uniqueId: note.uniqueId,
        title: note.title,
        content: note.content,
        expiresAt: note.expiresAt,
        createdAt: note.createdAt
      }
    });
  } catch (error) {
    console.error('Error creating note:', error);
    res.status(500).json({ error: 'Failed to create note' });
  }
});

// Get a note by unique ID
router.get('/:uniqueId', async (req, res) => {
  try {
    const { uniqueId } = req.params;
    
    const note = await Note.findOne({ uniqueId });
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Check if note has expired
    if (note.expiresAt < new Date()) {
      await Note.findByIdAndDelete(note._id);
      return res.status(410).json({ error: 'Note has expired and been deleted' });
    }

    res.json({
      id: note._id,
      uniqueId: note.uniqueId,
      title: note.title,
      content: note.content,
      expiresAt: note.expiresAt,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt
    });
  } catch (error) {
    console.error('Error fetching note:', error);
    res.status(500).json({ error: 'Failed to fetch note' });
  }
});

// Update a note by unique ID
router.put('/:uniqueId', async (req, res) => {
  try {
    const { uniqueId } = req.params;
    const { title, content } = req.body;
    
    const note = await Note.findOne({ uniqueId });
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Check if note has expired
    if (note.expiresAt < new Date()) {
      await Note.findByIdAndDelete(note._id);
      return res.status(410).json({ error: 'Note has expired and been deleted' });
    }

    // Update note
    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    
    await note.save();

    res.json({
      message: 'Note updated successfully',
      note: {
        id: note._id,
        uniqueId: note.uniqueId,
        title: note.title,
        content: note.content,
        expiresAt: note.expiresAt,
        createdAt: note.createdAt,
        updatedAt: note.updatedAt
      }
    });
  } catch (error) {
    console.error('Error updating note:', error);
    res.status(500).json({ error: 'Failed to update note' });
  }
});

// Delete a note by unique ID
router.delete('/:uniqueId', async (req, res) => {
  try {
    const { uniqueId } = req.params;
    
    const note = await Note.findOneAndDelete({ uniqueId });
    
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Error deleting note:', error);
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

module.exports = router;
