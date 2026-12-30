module.exports = (req, res) => {
  res.status(404).json({
    error: { status: 404, message: 'Not found' }
  });
};
