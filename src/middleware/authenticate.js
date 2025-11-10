const TokenManager = require('../tokenize/TokenManager');
const { AuthenticationError } = require('../exceptions');

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('Missing authentication');
    }

    const token = authHeader.substring(7);
    const payload = TokenManager.verifyAccessToken(token);

    req.user = payload;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticate;
