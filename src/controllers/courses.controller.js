const courses = require('../models/courses.model');
const lessons = require('../models/lessons.model');

async function getAll(req, res) {
  const data = await courses.getAll(req.query.level);
  res.json({ count: data.length, data });
}

async function getById(req, res) {
  const course = await courses.getById(req.params.id);
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }

  const items = await lessons.getAll(course.id);
  res.json({ data: { ...course, lessons: items } });
}

async function create(req, res) {
  const course = await courses.create(req.validatedData);
  res.set('Location', `/api/courses/${course.id}`);
  res.status(201).json({ data: course });
}

async function replace(req, res) {
  const course = await courses.replace(
    req.params.id, req.validatedData
  );
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }
  res.json({ data: course });
}

async function update(req, res) {
  const course = await courses.update(
    req.params.id, req.validatedData
  );
  if (!course) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }
  res.json({ data: course });
}

async function remove(req, res) {
  const deleted = await courses.remove(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      error: { status: 404, message: 'Course not found' }
    });
  }
  res.status(204).end();
}

module.exports = {
  getAll, getById, create, replace, update, remove
};
