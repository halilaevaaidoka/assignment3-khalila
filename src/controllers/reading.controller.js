const courses = require('../models/courses.model');
const { getReading } = require('../services/openLibrary.service');

async function get(req, res) {
  const course = await courses.getById(req.params.id);

  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  const books = await getReading(course.title);

  res.json({ data: { books } });
}

module.exports = { get };
