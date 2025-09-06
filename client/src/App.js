import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Home component for creating new notes
function Home() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [expirationDays, setExpirationDays] = useState(7);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await axios.post(`${API_URL}/notes`, {
        title,
        content,
        expirationDays
      });

      setMessage('Note created successfully!');
      const noteId = response.data.note.uniqueId;
      
      // Clear form
      setTitle('');
      setContent('');
      
      // Navigate to the note after a short delay
      setTimeout(() => {
        navigate(`/note/${noteId}`);
      }, 1500);

    } catch (error) {
      setError(error.response?.data?.error || 'Failed to create note');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="text-center mb-3">
        <h1>✨ Elegant Notepad</h1>
        <p>Create beautiful, auto-expiring notes that anyone can view and edit</p>
      </div>

      <div className="card">
        <h2>Create New Note</h2>
        
        {message && (
          <div className="alert alert-success">
            {message}
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">
              Note Title
            </label>
            <input
              type="text"
              id="title"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title (optional)"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="content">
              Note Content
            </label>
            <textarea
              id="content"
              className="form-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start writing your note here..."
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="expiration">
              Expiration Period
            </label>
            <select
              id="expiration"
              className="form-select"
              value={expirationDays}
              onChange={(e) => setExpirationDays(parseInt(e.target.value))}
            >
              <option value={1}>1 Day</option>
              <option value={7}>7 Days</option>
              <option value={30}>30 Days</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Note'}
          </button>
        </form>
      </div>

      <div className="card">
        <h3>How it works</h3>
        <ul>
          <li>Create a beautiful note with your content</li>
          <li>Choose your preferred expiration period (1, 7, or 30 days)</li>
          <li>Share your note with a unique, elegant URL</li>
          <li>Collaborate with others who can view and edit</li>
          <li>Your note gracefully expires and disappears automatically</li>
        </ul>
      </div>
    </div>
  );
}

// Note component for viewing and editing notes
function Note() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
      const response = await axios.get(`${API_URL}/notes/${id}`);
      setNote(response.data);
      setTitle(response.data.title);
      setContent(response.data.content);
    } catch (error) {
      if (error.response?.status === 404) {
        setError('Note not found');
      } else if (error.response?.status === 410) {
        setError('This note has expired and been deleted');
      } else {
        setError('Failed to load note');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setMessage('');

    try {
      const response = await axios.put(`${API_URL}/notes/${id}`, {
        title,
        content
      });

      setNote(response.data.note);
      setMessage('Note saved successfully!');
      
      setTimeout(() => {
        setMessage('');
      }, 3000);

    } catch (error) {
      if (error.response?.status === 410) {
        setError('This note has expired and been deleted');
      } else {
        setError('Failed to save note');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`${API_URL}/notes/${id}`);
        setError('Note deleted successfully');
        setTimeout(() => {
          window.location.href = '/';
        }, 2000);
      } catch (error) {
        setError('Failed to delete note');
      }
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading note...</div>
      </div>
    );
  }

  if (error && !note) {
    return (
      <div className="container">
        <div className="alert alert-error">
          {error}
        </div>
        <div className="text-center">
          <a href="/" className="btn btn-primary">Create New Note</a>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getTimeRemaining = (expiresAt) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diff = expiry - now;
    
    if (diff <= 0) return 'Expired';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days} day(s) remaining`;
    if (hours > 0) return `${hours} hour(s) remaining`;
    return `${minutes} minute(s) remaining`;
  };

  return (
    <div className="container">
      <div className="text-center mb-3">
        <h1>✨ {note?.title || 'Untitled Note'}</h1>
        <a href="/" className="btn btn-secondary">← Back to Home</a>
      </div>

      {message && (
        <div className="alert alert-success">
          {message}
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <div className="card">
        <div className="form-group">
          <label className="form-label" htmlFor="note-title">
            Title
          </label>
          <input
            type="text"
            id="note-title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="note-content">
            Content
          </label>
          <textarea
            id="note-content"
            className="form-textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ minHeight: '400px' }}
          />
        </div>

        <div className="form-group">
          <button
            onClick={handleSave}
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          
          <button
            onClick={handleDelete}
            className="btn btn-danger"
            style={{ marginLeft: '10px' }}
          >
            Delete Note
          </button>
        </div>
      </div>

      <div className="card">
        <h3>Note Information</h3>
        <p><strong>URL:</strong> {window.location.href}</p>
        <p><strong>Created:</strong> {formatDate(note?.createdAt)}</p>
        <p><strong>Last Updated:</strong> {formatDate(note?.updatedAt)}</p>
        <p><strong>Expires:</strong> {formatDate(note?.expiresAt)}</p>
        <p><strong>Time Remaining:</strong> {getTimeRemaining(note?.expiresAt)}</p>
      </div>
    </div>
  );
}

// Main App component
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/note/:id" element={<Note />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
