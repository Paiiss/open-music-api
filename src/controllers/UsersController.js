const UsersService = require('../services/UsersService');

const usersService = new UsersService();

class UsersController {
  async postUser(req, res, next) {
    try {
      const { username, password, fullname } = req.body;

      const userId = await usersService.addUser({
        username,
        password,
        fullname,
      });

      res.status(201).json({
        status: 'success',
        data: {
          userId,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UsersController();
