const tasks = require('../models/tasks.model');
const subtasks = require('../models/subtasks.model');
const holidays = require('../services/nager.service');

function sendNotFound(res, message = 'Task not found') {
  res.status(404).json({ error: { status: 404, message } });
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
  const task = await tasks.findById(req.params.id);
  if (!task) return sendNotFound(res);
  res.json({ data: { ...task, subtasks: await subtasks.findByTask(task.id) } });
}

async function getHoliday(req, res) {
  const task = await tasks.findById(req.params.id);
  if (!task) return sendNotFound(res);
  if (!task.dueDate) return sendNotFound(res, 'Task has no due date');
  res.json({ data: await holidays.findHoliday(task.dueDate) });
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

module.exports = { getAll, getOne, getHoliday, create, replace, update, remove };