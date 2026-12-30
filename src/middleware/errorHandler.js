module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        status: 400,
        message: 'Invalid JSON in request body'
      }
    });
  }

  if ([404, 502, 504].includes(err.status)) {
    return res.status(err.status).json({
      error: { status: err.status, message: err.message }
    });
  }

  console.error(req.id, err.stack);

  res.status(500).json({
    error: {
      status: 500,
      message: 'Internal server error',
      requestId: req.id
    }
  });
};
