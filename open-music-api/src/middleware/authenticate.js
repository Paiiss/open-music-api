const TokenManager = require('../tokenize/TokenManager');
const { AuthenticationError } = require('../exceptions');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new AuthenticationError('Missing authentication');
    }

    if (!authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('Invalid authentication format');
    }

    const token = authHeader.substring(7);
    
    if (!token) {
      throw new AuthenticationError('Token tidak ditemukan');
    }

    const payload = TokenManager.verifyAccessToken(token);

    req.user = payload;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(new AuthenticationError('Token tidak valid'));
    }
    if (error.name === 'TokenExpiredError') {
      return next(new AuthenticationError('Token kadaluwarsa'));
    }
    next(error);
  }
};

module.exports = authenticate;
