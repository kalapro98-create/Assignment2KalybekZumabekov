const tasks = require('../models/tasks.model');
function sendNotFound(res) {
  res.status(404).json({ error: { status: 404, message: 'Task not found' } });
}
function sendTask(res, task) {
  if (!task) return sendNotFound(res);
  res.json({ data: task });
}
async function getAll(req, res) {
  const list = await tasks.findAll(req.query.status);
  res.json({ count: list.length, data: list });
}
async function getOne(req, res) {
  sendTask(res, await tasks.findById(req.params.id));
}
async function create(req, res) {
  const task = await tasks.create(req.body);
  res.status(201).set('Location', `${req.baseUrl}/${task.id}`).json({ data: task });
}
async function replace(req, res) {
  sendTask(res, await tasks.replace(req.params.id, req.body));
}
async function update(req, res) {
  sendTask(res, await tasks.update(req.params.id, req.body));
}
async function remove(req, res) {
  const deleted = await tasks.remove(req.params.id);
  if (!deleted) return sendNotFound(res);
  res.status(204).end();
}
module.exports = { getAll, getOne, create, replace, update, remove };