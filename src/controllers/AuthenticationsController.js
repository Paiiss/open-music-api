const UsersService = require('../services/UsersService');
const AuthenticationsService = require('../services/AuthenticationsService');
const TokenManager = require('../tokenize/TokenManager');

const usersService = new UsersService();
const authenticationsService = new AuthenticationsService();

class AuthenticationsController {
  async postAuthentication(req, res, next) {
    try {
      const { username, password } = req.body;

      const id = await usersService.verifyUserCredential(username, password);

      const accessToken = TokenManager.generateAccessToken({ userId: id });
      const refreshToken = TokenManager.generateRefreshToken({ userId: id });

      await authenticationsService.addRefreshToken(refreshToken);

      res.status(201).json({
        status: 'success',
        data: {
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async putAuthentication(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await authenticationsService.verifyRefreshToken(refreshToken);
      const { userId } = TokenManager.verifyRefreshToken(refreshToken);

      const accessToken = TokenManager.generateAccessToken({ userId });

      res.status(200).json({
        status: 'success',
        data: {
          accessToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAuthentication(req, res, next) {
    try {
      const { refreshToken } = req.body;

      await authenticationsService.verifyRefreshToken(refreshToken);
      await authenticationsService.deleteRefreshToken(refreshToken);

      res.status(200).json({
        status: 'success',
        message: 'Refresh token berhasil dihapus',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthenticationsController();
