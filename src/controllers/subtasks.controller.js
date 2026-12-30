const tasks = require('../models/tasks.model');
const subtasks = require('../models/subtasks.model');
function sendNotFound(res, message) {
  res.status(404).json({ error: { status: 404, message } });
}
async function getAll(req, res) {
  const task = await tasks.findById(req.params.id);
  if (!task) return sendNotFound(res, 'Task not found');
  const list = await subtasks.findByTask(task.id);
  res.json({ count: list.length, data: list });
}
async function create(req, res) {
  const task = await tasks.findById(req.params.id);
  if (!task) return sendNotFound(res, 'Task not found');
  res.status(201).json({ data: await subtasks.create(task.id, req.body) });
}
async function remove(req, res) {
  const deleted = await subtasks.remove(req.params.id, req.params.relatedId);
  if (!deleted) return sendNotFound(res, 'Subtask not found');
  res.status(204).end();
}
module.exports = { getAll, create, remove };