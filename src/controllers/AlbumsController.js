const AlbumsService = require('../services/AlbumsService');

const albumsService = new AlbumsService();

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
}

module.exports = new AlbumsController();
