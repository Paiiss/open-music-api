const express = require('express');
const ExportsController = require('../controllers/ExportsController');
const authenticate = require('../middleware/authenticate');
const validate = require('../middleware/validate');
const { ExportPlaylistPayloadSchema } = require('../validator/exports/schema');

const router = express.Router();

router.post(
  '/playlists/:playlistId',
  authenticate,
  validate(ExportPlaylistPayloadSchema),
  ExportsController.postExportPlaylist
);

module.exports = router;
