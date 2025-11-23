const express = require('express');
const SongsController = require('../controllers/SongsController');
const validate = require('../middleware/validate');
const { SongPayloadSchema } = require('../validator/songs/schema');

const router = express.Router();

router.post('/', validate(SongPayloadSchema), SongsController.postSong);
router.get('/', SongsController.getSongs);
router.get('/:id', SongsController.getSongById);
router.put('/:id', validate(SongPayloadSchema), SongsController.putSongById);
router.delete('/:id', SongsController.deleteSongById);

module.exports = router;
