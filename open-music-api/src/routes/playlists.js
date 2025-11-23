const express = require('express');
const PlaylistsController = require('../controllers/PlaylistsController');
const authenticate = require('../middleware/authenticate');
const validate = require('../middleware/validate');
const {
  PlaylistPayloadSchema,
  PlaylistSongPayloadSchema,
} = require('../validator/playlists/schema');

const router = express.Router();

// All playlist routes require authentication
router.use(authenticate);

router.post('/', validate(PlaylistPayloadSchema), PlaylistsController.postPlaylist);
router.get('/', PlaylistsController.getPlaylists);
router.delete('/:id', PlaylistsController.deletePlaylistById);

// Playlist songs
router.post(
  '/:id/songs',
  validate(PlaylistSongPayloadSchema),
  PlaylistsController.postSongToPlaylist
);
router.get('/:id/songs', PlaylistsController.getSongsFromPlaylist);
router.delete(
  '/:id/songs',
  validate(PlaylistSongPayloadSchema),
  PlaylistsController.deleteSongFromPlaylist
);

// Playlist activities (Opsional)
router.get('/:id/activities', PlaylistsController.getPlaylistActivities);

module.exports = router;
