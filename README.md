# MERN Notepad App

A full-stack web application built with the MERN stack (MongoDB, Express.js, React, Node.js) for creating and managing auto-expiring text notes.

## Features

- ✅ Create new text notes with custom titles
- ✅ Auto-generate unique URLs for each note
- ✅ Set expiration periods (1 day, 7 days, or 30 days)
- ✅ Auto-delete expired notes
- ✅ View and edit notes by anyone with the URL
- ✅ Real-time expiration countdown
- ✅ Modern, responsive UI

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **node-cron** - Task scheduler for auto-deletion
- **uuid** - Unique ID generation

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with modern gradients and animations

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mern-notepad-app
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/notepad-app
   PORT=5000
   NODE_ENV=development
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

## Running the Application

### Development Mode

1. **Start the backend server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

2. **Start the React frontend** (in a new terminal)
   ```bash
   npm run client
   ```
   The client will run on `http://localhost:3000`

### Production Mode

1. **Build the React app**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## API Endpoints

### Notes API (`/api/notes`)

- **POST /** - Create a new note
  ```json
  {
    "title": "My Note Title",
    "content": "Note content here...",
    "expirationDays": 7
  }
  ```

- **GET /:uniqueId** - Get a note by unique ID

- **PUT /:uniqueId** - Update a note by unique ID
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content..."
  }
  ```

- **DELETE /:uniqueId** - Delete a note by unique ID

## Database Schema

### Note Model
```javascript
{
  title: String (default: "Untitled Note"),
  content: String (default: ""),
  uniqueId: String (unique, auto-generated UUID),
  expiresAt: Date (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-updated)
}
```

## Auto-Deletion System

The application includes a cron job that runs every hour to automatically delete expired notes:

```javascript
cron.schedule('0 * * * *', async () => {
  // Delete notes where expiresAt < current date
});
```

## Usage

1. **Create a Note**
   - Visit the home page
   - Enter a title (optional)
   - Write your content
   - Select expiration period (1, 7, or 30 days)
   - Click "Create Note"

2. **Share a Note**
   - After creating, you'll get a unique URL
   - Share this URL with anyone
   - They can view and edit the note

3. **Edit a Note**
   - Visit the note URL
   - Make changes to title or content
   - Click "Save Changes"

4. **Delete a Note**
   - Visit the note URL
   - Click "Delete Note"
   - Confirm deletion

## Security Considerations

- Notes are publicly accessible via URL (no authentication)
- Consider adding authentication for production use
- Implement rate limiting for API endpoints
- Add input validation and sanitization

## Deployment

### Heroku
1. Create a Heroku app
2. Set environment variables in Heroku dashboard
3. Connect to GitHub repository
4. Enable automatic deployments

### Environment Variables for Production
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/notepad-app
PORT=5000
NODE_ENV=production
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
