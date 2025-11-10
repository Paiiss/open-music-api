const express = require('express');
const AuthenticationsController = require('../controllers/AuthenticationsController');
const validate = require('../middleware/validate');
const {
  PostAuthenticationPayloadSchema,
  PutAuthenticationPayloadSchema,
  DeleteAuthenticationPayloadSchema,
} = require('../validator/authentications/schema');

const router = express.Router();

router.post(
  '/',
  validate(PostAuthenticationPayloadSchema),
  AuthenticationsController.postAuthentication
);
router.put(
  '/',
  validate(PutAuthenticationPayloadSchema),
  AuthenticationsController.putAuthentication
);
router.delete(
  '/',
  validate(DeleteAuthenticationPayloadSchema),
  AuthenticationsController.deleteAuthentication
);

module.exports = router;
