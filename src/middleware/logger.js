function logger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const time = new Date().toISOString();
    console.log(`[${time}] ${req.id.slice(0, 8)} ${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`);
  });
  next();
}
module.exports = logger;