const ProducerService = require('../services/ProducerService');
const PlaylistsService = require('../services/PlaylistsService');

const producerService = new ProducerService();
const playlistsService = new PlaylistsService();

class ExportsController {
  async postExportPlaylist(req, res, next) {
    try {
      const { playlistId } = req.params;
      const { targetEmail } = req.body;
      const { userId } = req.user;

      // Verify that user is the owner of the playlist
      await playlistsService.verifyPlaylistOwner(playlistId, userId);

      const message = {
        playlistId,
        targetEmail,
      };

      await producerService.sendMessage('export:playlists', JSON.stringify(message));

      res.status(201).json({
        status: 'success',
        message: 'Permintaan Anda sedang kami proses',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ExportsController();
