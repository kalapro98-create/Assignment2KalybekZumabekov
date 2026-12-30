const express = require('express');
const controller = require('../controllers/subtasks.controller');
const model = require('../models/subtasks.model');
const validate = require('../middleware/validate');
const { methodNotAllowed } = require('../middleware/notFound');
const router = express.Router({ mergeParams: true });
router.route('/')
  .get(controller.getAll)
  .post(validate(model.validate), controller.create)
  .all(methodNotAllowed('GET, POST'));
router.route('/:relatedId')
  .delete(controller.remove)
  .all(methodNotAllowed('DELETE'));

module.exports = router;