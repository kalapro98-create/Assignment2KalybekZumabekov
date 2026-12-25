const express = require('express');
const controller = require('../controllers/tasks.controller');
const model = require('../models/tasks.model');
const validate = require('../middleware/validate');
const router = express.Router();
const validateTask = validate(model.validate);
function methodNotAllowed(allowed) {
  return (req, res) => {
    res.status(405).set('Allow', allowed).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  };
}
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
module.exports = router;