const express = require('express');
const CollaborationsController = require('../controllers/CollaborationsController');
const authenticate = require('../middleware/authenticate');
const validate = require('../middleware/validate');
const { CollaborationPayloadSchema } = require('../validator/collaborations/schema');

const router = express.Router();

// All collaboration routes require authentication
router.use(authenticate);

router.post('/', validate(CollaborationPayloadSchema), CollaborationsController.postCollaboration);
router.delete(
  '/',
  validate(CollaborationPayloadSchema),
  CollaborationsController.deleteCollaboration
);

module.exports = router;
