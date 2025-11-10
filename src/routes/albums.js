const express = require('express');
const AlbumsController = require('../controllers/AlbumsController');
const validate = require('../middleware/validate');
const { AlbumPayloadSchema } = require('../validator/albums/schema');

const router = express.Router();

router.post('/', validate(AlbumPayloadSchema), AlbumsController.postAlbum);
router.get('/:id', AlbumsController.getAlbumById);
router.put('/:id', validate(AlbumPayloadSchema), AlbumsController.putAlbumById);
router.delete('/:id', AlbumsController.deleteAlbumById);

module.exports = router;
