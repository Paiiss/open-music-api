require('dotenv').config();
const express = require('express');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const usersRoutes = require('./routes/users');
const authenticationsRoutes = require('./routes/authentications');
const albumsRoutes = require('./routes/albums');
const songsRoutes = require('./routes/songs');
const playlistsRoutes = require('./routes/playlists');
const collaborationsRoutes = require('./routes/collaborations');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/users', usersRoutes);
app.use('/authentications', authenticationsRoutes);
app.use('/albums', albumsRoutes);
app.use('/songs', songsRoutes);
app.use('/playlists', playlistsRoutes);
app.use('/collaborations', collaborationsRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'OpenMusic API v2',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: 'fail',
    message: 'Resource tidak ditemukan',
  });
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

app.listen(PORT, HOST, () => {
  console.log(`Server berjalan pada http://${HOST}:${PORT}`);
});

module.exports = app;
