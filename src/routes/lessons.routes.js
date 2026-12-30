const express = require('express');
const controller = require('../controllers/lessons.controller');
const validate = require('../middleware/validate');
const router = express.Router({ mergeParams: true });

function denied(allow) {
  return (req, res) => {
    res.set('Allow', allow);
    res.status(405).json({
      error: { status: 405, message: 'Method not allowed' }
    });
  };
}

router.route('/')
  .get(controller.getAll)
  .post(validate('lesson'), controller.create)
  .head(denied('GET, POST'))
  .all(denied('GET, POST'));

router.route('/:lessonId')
  .delete(controller.remove)
  .all(denied('DELETE'));

module.exports = router;
