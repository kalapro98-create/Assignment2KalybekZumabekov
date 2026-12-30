const HttpError = require('../services/HttpError');

function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { status: 400, message: 'Invalid JSON in request body' },
    });
  }
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: { status: err.status, message: err.message } });
  }
  console.error(err.stack);
  res.status(500).json({
    error: { status: 500, message: 'Internal server error', requestId: req.id },
  });
}

module.exports = errorHandler;