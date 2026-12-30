const rules = require('../models/validation');

function validate(type = 'course', partial = false) {
  return (req, res, next) => {
    const result = type === 'lesson'
      ? rules.validateLesson(req.body)
      : rules.validateCourse(req.body, partial);

    if (result.errors.length) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: result.errors
        }
      });
    }

    req.validatedData = result.data;
    next();
  };
}

module.exports = validate;
