const express = require('express');
const controller = require('../controllers/tasks.controller');
const model = require('../models/tasks.model');
const validate = require('../middleware/validate');
const { methodNotAllowed } = require('../middleware/notFound');

const router = express.Router();
const validateTask = validate(model.validate);

router.route('/')
  .get(controller.getAll)
  .post(validateTask, controller.create)
  .all(methodNotAllowed('GET, POST'));
router.route('/:id')
  .get(controller.getOne)
  .put(validateTask, controller.replace)
  .patch(validateTask, controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));
router.route('/:id/holiday')
  .get(controller.getHoliday)
  .all(methodNotAllowed('GET'));

module.exports = router;