const AlbumsService = require('../services/AlbumsService');
const CacheService = require('../services/CacheService');

const albumsService = new AlbumsService();
const cacheService = new CacheService();

class AlbumsController {
  async postAlbum(req, res, next) {
    try {
      const { name, year } = req.body;

      const albumId = await albumsService.addAlbum({ name, year });

      res.status(201).json({
        status: 'success',
        data: {
          albumId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getAlbumById(req, res, next) {
    try {
      const { id } = req.params;

      const album = await albumsService.getAlbumById(id);

      res.status(200).json({
        status: 'success',
        data: {
          album,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putAlbumById(req, res, next) {
    try {
      const { id } = req.params;
      const { name, year } = req.body;

      await albumsService.editAlbumById(id, { name, year });

      res.status(200).json({
        status: 'success',
        message: 'Album berhasil diperbarui',
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAlbumById(req, res, next) {
    try {
      const { id } = req.params;

      await albumsService.deleteAlbumById(id);

      res.status(200).json({
        status: 'success',
        message: 'Album berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }

  async postAlbumCover(req, res, next) {
    try {
      const { id } = req.params;
      const { file } = req;

      if (!file) {
        return res.status(400).json({
          status: 'fail',
          message: 'File cover tidak ditemukan',
        });
      }

      const filename = file.filename;
      const coverUrl = `http://${process.env.HOST}:${process.env.PORT}/uploads/covers/${filename}`;

      await albumsService.addAlbumCover(id, coverUrl);

      res.status(201).json({
        status: 'success',
        message: 'Sampul berhasil diunggah',
      });
    } catch (error) {
      next(error);
    }
  }

  async postAlbumLike(req, res, next) {
    try {
      const { id } = req.params;
      const { userId } = req.user;

      await albumsService.addAlbumLike(userId, id);

      // Delete cache
      await cacheService.delete(`album:${id}:likes`);

      res.status(201).json({
        status: 'success',
        message: 'Album berhasil disukai',
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAlbumLike(req, res, next) {
    try {
      const { id } = req.params;
      const { userId } = req.user;

      await albumsService.deleteAlbumLike(userId, id);

      // Delete cache
      await cacheService.delete(`album:${id}:likes`);

      res.status(200).json({
        status: 'success',
        message: 'Like berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }

  async getAlbumLikes(req, res, next) {
    try {
      const { id } = req.params;
      const cacheKey = `album:${id}:likes`;

      try {
        // Try to get from cache
        const cachedLikes = await cacheService.get(cacheKey);
        return res
          .status(200)
          .set('X-Data-Source', 'cache')
          .json({
            status: 'success',
            data: {
              likes: parseInt(cachedLikes),
            },
          });
      } catch (error) {
        // Cache miss, get from database
        const likes = await albumsService.getAlbumLikes(id);

        // Store in cache for 30 minutes (1800 seconds)
        await cacheService.set(cacheKey, likes.toString(), 1800);

        res.status(200).json({
          status: 'success',
          data: {
            likes,
          },
        });
      }
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AlbumsController();
