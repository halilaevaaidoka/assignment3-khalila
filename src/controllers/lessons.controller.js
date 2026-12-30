const courses = require('../models/courses.model');
const lessons = require('../models/lessons.model');

async function getAll(req, res) {
  const course = await courses.getById(req.params.id);
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  const data = await lessons.getAll(course.id);
  res.json({ count: data.length, data });
}

async function create(req, res) {
  const course = await courses.getById(req.params.id);
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  const lesson = await lessons.create(
    course.id, req.validatedData
  );

  res.status(201).json({ data: lesson });
}

async function remove(req, res) {
  const deleted = await lessons.remove(
    req.params.id, req.params.lessonId
  );

  if (!deleted) {
    return res.status(404).json({
      error: { status: 404, message: 'Lesson not found' }
    });
  }

  res.status(204).end();
}

module.exports = { getAll, create, remove };
