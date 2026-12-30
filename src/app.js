const express = require('express');
const coursesRoutes = require('./routes/courses.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

function denyRoot(req, res) {
  res.set('Allow', 'GET');
  res.status(405).json({
    error: { status: 405, message: 'Method not allowed' }
  });
}

app.route('/')
  .get((req, res) => {
    res.json({
      name: 'Khalila Aida Narzullakyzy',
      group: 'SE-2531',
      variant: 6,
      resource: 'Courses',
      endpoints: [
        'GET /',
        'GET /api/courses',
        'GET /api/courses/:id',
        'POST /api/courses',
        'PUT /api/courses/:id',
        'PATCH /api/courses/:id',
        'DELETE /api/courses/:id',
        'GET /api/courses/:id/lessons',
        'POST /api/courses/:id/lessons',
        'DELETE /api/courses/:id/lessons/:lessonId'
      ]
    });
  })
  .head(denyRoot)
  .all(denyRoot);

app.use('/api/courses', coursesRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
