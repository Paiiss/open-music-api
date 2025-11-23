const jwt = require('jsonwebtoken');
const { AuthenticationError } = require('../exceptions');

const TokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, {
      expiresIn: process.env.ACCESS_TOKEN_AGE,
    }),

  generateRefreshToken: (payload) => jwt.sign(payload, process.env.REFRESH_TOKEN_KEY),

  verifyRefreshToken: (refreshToken) => {
    try {
      const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
      return payload;
    } catch (error) {
      throw new AuthenticationError('Refresh token tidak valid');
    }
  },

  verifyAccessToken: (accessToken) => {
    try {
      const payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_KEY);

      return payload;
    } catch (error) {
      throw new AuthenticationError('Access token tidak valid');
    }
  },
};

module.exports = TokenManager;
