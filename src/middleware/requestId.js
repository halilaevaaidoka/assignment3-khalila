const { randomUUID } = require('crypto');

module.exports = (req, res, next) => {
  req.id = randomUUID();
  res.set('X-Request-Id', req.id);
  next();
};
