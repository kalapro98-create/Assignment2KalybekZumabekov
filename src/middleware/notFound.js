function notFound(req, res) {
  res.status(404).json({ error: { status: 404, message: 'Route not found' } });
}
function methodNotAllowed(allowed) {
  return (req, res) => {
    res.status(405).set('Allow', allowed).json({
      error: { status: 405, message: 'Method not allowed' },
    });
  };
}

module.exports = { notFound, methodNotAllowed };