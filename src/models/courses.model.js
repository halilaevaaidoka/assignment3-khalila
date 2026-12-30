const pool = require('../db');

const fields = `
  id, title, instructor, level, credits,
  created_at AS "createdAt",
  updated_at AS "updatedAt"
`;

function validUUID(id) {
  return typeof id === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

async function getAll(level) {
  const result = await pool.query(`
    SELECT ${fields} FROM courses
    WHERE ($1::text IS NULL OR LOWER(level) = LOWER($1))
    ORDER BY created_at, id
  `, [level ?? null]);

  return result.rows;
}

async function getById(id) {
  if (!validUUID(id)) return null;

  const result = await pool.query(
    `SELECT ${fields} FROM courses WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
}

async function create(data) {
  const result = await pool.query(`
    INSERT INTO courses (title, instructor, level, credits)
    VALUES ($1, $2, $3, $4)
    RETURNING ${fields}
  `, [
    data.title,
    data.instructor,
    data.level,
    data.credits ?? null
  ]);

  return result.rows[0];
}

async function replace(id, data) {
  if (!validUUID(id)) return null;

  const result = await pool.query(`
    UPDATE courses
    SET title = $2, instructor = $3,
        level = $4, credits = $5,
        updated_at = now()
    WHERE id = $1
    RETURNING ${fields}
  `, [
    id, data.title, data.instructor,
    data.level, data.credits ?? null
  ]);

  return result.rows[0] || null;
}

async function update(id, data) {
  if (!validUUID(id)) return null;

  const result = await pool.query(`
    UPDATE courses
    SET title = COALESCE($2, title),
        instructor = COALESCE($3, instructor),
        level = COALESCE($4, level),
        credits = COALESCE($5, credits),
        updated_at = now()
    WHERE id = $1
    RETURNING ${fields}
  `, [
    id, data.title ?? null,
    data.instructor ?? null,
    data.level ?? null,
    data.credits ?? null
  ]);

  return result.rows[0] || null;
}

async function remove(id) {
  if (!validUUID(id)) return false;

  const result = await pool.query(
    'DELETE FROM courses WHERE id = $1',
    [id]
  );

  return result.rowCount > 0;
}

module.exports = {
  getAll,
  getById,
  create,
  replace,
  update,
  remove,
  validUUID
};