const express = require('express');
const UsersController = require('../controllers/UsersController');
const validate = require('../middleware/validate');
const { UserPayloadSchema } = require('../validator/users/schema');

const router = express.Router();

router.post('/', validate(UserPayloadSchema), UsersController.postUser);

module.exports = router;
