const CollaborationsService = require('../services/CollaborationsService');
const PlaylistsService = require('../services/PlaylistsService');
const UsersService = require('../services/UsersService');

const collaborationsService = new CollaborationsService();
const playlistsService = new PlaylistsService();
const usersService = new UsersService();

class CollaborationsController {
  async postCollaboration(req, res, next) {
    try {
      const { playlistId, userId } = req.body;
      const { userId: ownerId } = req.user;

      await usersService.getUserById(userId);
      await playlistsService.verifyPlaylistOwner(playlistId, ownerId);
      const collaborationId = await collaborationsService.addCollaboration(playlistId, userId);

      res.status(201).json({
        status: 'success',
        data: {
          collaborationId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCollaboration(req, res, next) {
    try {
      const { playlistId, userId } = req.body;
      const { userId: ownerId } = req.user;

      await playlistsService.verifyPlaylistOwner(playlistId, ownerId);
      await collaborationsService.deleteCollaboration(playlistId, userId);

      res.status(200).json({
        status: 'success',
        message: 'Kolaborasi berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CollaborationsController();
