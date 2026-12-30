function validateCourse(body, partial = false) {
  const errors = [];
  const data = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Invalid request body'], data };
  }

  for (const key of ['title', 'instructor']) {
    if (!partial || key in body) {
      if (typeof body[key] !== 'string' || !body[key].trim()) {
        errors.push(key + ' must be a non-empty string');
      } else {
        data[key] = body[key].trim();
      }
    }
  }

  if (!partial || 'level' in body) {
    if (!['beginner', 'intermediate', 'advanced'].includes(body.level)) {
      errors.push('Invalid level');
    } else {
      data.level = body.level;
    }
  }

  if ('credits' in body) {
    if (!Number.isInteger(body.credits) ||
        body.credits < 1 || body.credits > 10) {
      errors.push('Credits must be between 1 and 10');
    } else {
      data.credits = body.credits;
    }
  }

  return { errors, data };
}

function validateLesson(body) {
  const errors = [];
  const data = {};

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Invalid request body'], data };
  }

  if (typeof body.title !== 'string' || !body.title.trim()) {
    errors.push('Title is required');
  } else {
    data.title = body.title.trim();
  }

  if (!Number.isInteger(body.durationMin) ||
      body.durationMin <= 0) {
    errors.push('Duration must be a positive integer');
  } else {
    data.durationMin = body.durationMin;
  }

  return { errors, data };
}

module.exports = { validateCourse, validateLesson };
