const express = require('express');
const multer = require('multer');
const path = require('path');
const AlbumsController = require('../controllers/AlbumsController');
const validate = require('../middleware/validate');
const authenticate = require('../middleware/authenticate');
const { AlbumPayloadSchema } = require('../validator/albums/schema');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, '../../uploads/covers'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 512000, // 512KB in bytes
  },
  fileFilter: (req, file, cb) => {
    const validMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validMimeTypes.includes(file.mimetype)) {
      return cb(new Error('File harus berupa gambar'), false);
    }
    cb(null, true);
  },
});

router.post('/', validate(AlbumPayloadSchema), AlbumsController.postAlbum);
router.get('/:id', AlbumsController.getAlbumById);
router.put('/:id', validate(AlbumPayloadSchema), AlbumsController.putAlbumById);
router.delete('/:id', AlbumsController.deleteAlbumById);

// New routes for v3
router.post('/:id/covers', upload.single('cover'), AlbumsController.postAlbumCover);
router.post('/:id/likes', authenticate, AlbumsController.postAlbumLike);
router.delete('/:id/likes', authenticate, AlbumsController.deleteAlbumLike);
router.get('/:id/likes', AlbumsController.getAlbumLikes);

module.exports = router;
