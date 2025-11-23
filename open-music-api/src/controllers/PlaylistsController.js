const PlaylistsService = require('../services/PlaylistsService');
const SongsService = require('../services/SongsService');
const PlaylistSongActivitiesService = require('../services/PlaylistSongActivitiesService');

const playlistsService = new PlaylistsService();
const songsService = new SongsService();
const activitiesService = new PlaylistSongActivitiesService();

class PlaylistsController {
  async postPlaylist(req, res, next) {
    try {
      const { name } = req.body;
      const { userId } = req.user;

      const playlistId = await playlistsService.addPlaylist({
        name,
        owner: userId,
      });

      res.status(201).json({
        status: 'success',
        data: {
          playlistId,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getPlaylists(req, res, next) {
    try {
      const { userId } = req.user;

      const playlists = await playlistsService.getPlaylists(userId);

      res.status(200).json({
        status: 'success',
        data: {
          playlists,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePlaylistById(req, res, next) {
    try {
      const { id } = req.params;
      const { userId } = req.user;

      await playlistsService.verifyPlaylistOwner(id, userId);
      await playlistsService.deletePlaylistById(id);

      res.status(200).json({
        status: 'success',
        message: 'Playlist berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }

  async postSongToPlaylist(req, res, next) {
    try {
      const { id } = req.params;
      const { songId } = req.body;
      const { userId } = req.user;

      await songsService.verifySongExists(songId);
      await playlistsService.verifyPlaylistAccess(id, userId);
      await playlistsService.addSongToPlaylist(id, songId);

      // Add activity
      await activitiesService.addActivity(id, songId, userId, 'add');

      res.status(201).json({
        status: 'success',
        message: 'Lagu berhasil ditambahkan ke playlist',
      });
    } catch (error) {
      next(error);
    }
  }

  async getSongsFromPlaylist(req, res, next) {
    try {
      const { id } = req.params;
      const { userId } = req.user;

      await playlistsService.verifyPlaylistAccess(id, userId);
      const playlist = await playlistsService.getSongsFromPlaylist(id);

      res.status(200).json({
        status: 'success',
        data: {
          playlist,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteSongFromPlaylist(req, res, next) {
    try {
      const { id } = req.params;
      const { songId } = req.body;
      const { userId } = req.user;

      await playlistsService.verifyPlaylistAccess(id, userId);
      await playlistsService.deleteSongFromPlaylist(id, songId);

      // Add activity
      await activitiesService.addActivity(id, songId, userId, 'delete');

      res.status(200).json({
        status: 'success',
        message: 'Lagu berhasil dihapus dari playlist',
      });
    } catch (error) {
      next(error);
    }
  }

  async getPlaylistActivities(req, res, next) {
    try {
      const { id } = req.params;
      const { userId } = req.user;

      await playlistsService.verifyPlaylistAccess(id, userId);
      const activities = await activitiesService.getActivities(id);

      res.status(200).json({
        status: 'success',
        data: {
          playlistId: id,
          activities,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PlaylistsController();
