const pool = require('../db');
const { validUUID } = require('./courses.model');

const fields = `
  id, course_id AS "courseId",
  title, duration_min AS "durationMin",
  created_at AS "createdAt"
`;

async function getAll(courseId) {
  const result = await pool.query(`
    SELECT ${fields}
    FROM lessons
    WHERE course_id = $1
    ORDER BY created_at, id
  `, [courseId]);

  return result.rows;
}

async function create(courseId, data) {
  const result = await pool.query(`
    INSERT INTO lessons (
      course_id, title, duration_min
    )
    VALUES ($1, $2, $3)
    RETURNING ${fields}
  `, [
    courseId,
    data.title,
    data.durationMin
  ]);

  return result.rows[0];
}

async function remove(courseId, lessonId) {
  if (!validUUID(courseId) || !validUUID(lessonId)) {
    return false;
  }

  const result = await pool.query(`
    DELETE FROM lessons
    WHERE course_id = $1 AND id = $2
  `, [courseId, lessonId]);

  return result.rowCount > 0;
}

module.exports = { getAll, create, remove };