const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const DATA_FILE = path.join(__dirname, '../../data/tasks.json');
const STATUSES = ['todo', 'in-progress', 'done'];
const REQUIRED = ['title'];
const RULES = {
  title: {
    isValid: (v) => typeof v === 'string' && v.trim().length >= 1 && v.length <= 100,
    message: 'title must be a string of 1-100 characters',
  },
  description: {
    isValid: (v) => typeof v === 'string',
    message: 'description must be a string',
  },
  status: {
    isValid: (v) => STATUSES.includes(v),
    message: `status must be one of: ${STATUSES.join(', ')}`,
  },
  dueDate: {
    isValid: isDate,
    message: 'dueDate must be a valid date in YYYY-MM-DD format',
  },
};
function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}
function validate(body, { partial = false } = {}) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return ['request body must be a JSON object'];
  }
  const errors = [];
  for (const [field, rule] of Object.entries(RULES)) {
    if (body[field] === undefined) {
      if (!partial && REQUIRED.includes(field)) errors.push(`${field} is required`);
    } else if (!rule.isValid(body[field])) {
      errors.push(rule.message);
    }
  }
  return errors;
}
function pickFields(body) {
  return Object.fromEntries(
    Object.keys(RULES)
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  );
}
async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    await writeAll([]);
    return [];
  }
}
async function writeAll(tasks) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}
async function findAll(status) {
  const tasks = await readAll();
  if (status === undefined) return tasks;
  const wanted = String(status).toLowerCase();
  return tasks.filter((task) => task.status?.toLowerCase() === wanted);
}
async function findById(id) {
  const tasks = await readAll();
  return tasks.find((task) => task.id === id);
}
async function create(body) {
  const tasks = await readAll();
  const now = new Date().toISOString();
  const task = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  await writeAll([...tasks, task]);
  return task;
}
async function save(id, buildTask) {
  const tasks = await readAll();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return undefined;
  tasks[index] = { ...buildTask(tasks[index]), updatedAt: new Date().toISOString() };
  await writeAll(tasks);
  return tasks[index];
}
function replace(id, body) {
  return save(id, (old) => ({ id: old.id, ...pickFields(body), createdAt: old.createdAt }));
}
function update(id, body) {
  return save(id, (old) => ({ ...old, ...pickFields(body) }));
}
async function remove(id) {
  const tasks = await readAll();
  const rest = tasks.filter((task) => task.id !== id);
  if (rest.length === tasks.length) return false;
  await writeAll(rest);
  return true;
}
module.exports = { validate, findAll, findById, create, replace, update, remove };