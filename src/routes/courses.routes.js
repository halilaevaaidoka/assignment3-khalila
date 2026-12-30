const express = require('express');
const controller = require('../controllers/courses.controller');
const lessonsRoutes = require('./lessons.routes');
const validate = require('../middleware/validate');
const router = express.Router();

function denied(allow) {
  return (req, res) => {
    res.set('Allow', allow);
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' }
    });
  };
}

router.use('/:id/lessons', lessonsRoutes);

router.route('/')
  .get(controller.getAll)
  .post(validate(), controller.create)
  .head(denied('GET, POST'))
  .all(denied('GET, POST'));

router.route('/:id/reading')
  .get(require('../controllers/reading.controller').get)
  .head(denied('GET'))
  .all(denied('GET'));

router.route('/:id')
  .get(controller.getById)
  .put(validate(), controller.replace)
  .patch(validate('course', true), controller.update)
  .delete(controller.remove)
  .head(denied('GET, PUT, PATCH, DELETE'))
  .all(denied('GET, PUT, PATCH, DELETE'));

module.exports = router;

