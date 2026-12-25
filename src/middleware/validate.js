function validate(check) {
  return (req, res, next) => {
    const details = check(req.body, { partial: req.method === 'PATCH' });
    if (details.length > 0) {
      return res.status(400).json({
        error: { status: 400, message: 'Validation failed', details },
      });
    }
    next();
  };
}
module.exports = validate;