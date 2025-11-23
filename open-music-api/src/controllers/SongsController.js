const SongsService = require('../services/SongsService');

const songsService = new SongsService();

class SongsController {
  async postSong(req, res, next) {
    try {
      const { title, year, performer, genre, duration, albumId } = req.body;

      const songId = await songsService.addSong({
        title,
        year,
        performer,
        genre,
        duration,
        albumId,
      });

      res.status(201).json({
        status: 'success',
        data: {
          songId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getSongs(req, res, next) {
    try {
      const { title, performer } = req.query;

      const songs = await songsService.getSongs(title, performer);

      res.status(200).json({
        status: 'success',
        data: {
          songs,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getSongById(req, res, next) {
    try {
      const { id } = req.params;

      const song = await songsService.getSongById(id);

      res.status(200).json({
        status: 'success',
        data: {
          song,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putSongById(req, res, next) {
    try {
      const { id } = req.params;
      const { title, year, performer, genre, duration, albumId } = req.body;

      await songsService.editSongById(id, {
        title,
        year,
        performer,
        genre,
        duration,
        albumId,
      });

      res.status(200).json({
        status: 'success',
        message: 'Lagu berhasil diperbarui',
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteSongById(req, res, next) {
    try {
      const { id } = req.params;

      await songsService.deleteSongById(id);

      res.status(200).json({
        status: 'success',
        message: 'Lagu berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SongsController();
