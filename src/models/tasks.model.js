const pool = require('../db');
const isUuid = require('./isUuid');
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
  if (typeof value !== 'string' || value.startsWith('0000') || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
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
const FIELDS = { title: 'title', description: 'description', status: 'status', dueDate: 'due_date' };
const COLUMNS = `id, title, description, status,
  to_char(due_date, 'YYYY-MM-DD') AS "dueDate",
  created_at AS "createdAt", updated_at AS "updatedAt"`;
function toTask(row) {
  return row && Object.fromEntries(Object.entries(row).filter(([, value]) => value !== null));
}
async function findAll(status) {
  const where = status === undefined ? '' : 'WHERE lower(status) = lower($1)';
  const params = status === undefined ? [] : [String(status)];
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM tasks ${where} ORDER BY created_at, id`, params);
  return rows.map(toTask);
}
async function findById(id) {
  if (!isUuid(id)) return undefined;
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM tasks WHERE id = $1`, [id]);
  return toTask(rows[0]);
}
async function create(body) {
  const values = Object.keys(FIELDS).map((field) => body[field] ?? null);
  const { rows } = await pool.query(
    `INSERT INTO tasks (title, description, status, due_date)
     VALUES ($1, $2, $3, $4) RETURNING ${COLUMNS}`, values);
  return toTask(rows[0]);
}
async function save(id, fields, body) {
  if (!isUuid(id)) return undefined;
  const sets = fields.map((field, i) => `${FIELDS[field]} = $${i + 2}`);
  const values = fields.map((field) => body[field] ?? null);
  const { rows } = await pool.query(
    `UPDATE tasks SET ${[...sets, 'updated_at = now()'].join(', ')}
     WHERE id = $1 RETURNING ${COLUMNS}`, [id, ...values]);
  return toTask(rows[0]);
}
function replace(id, body) {
  return save(id, Object.keys(FIELDS), body);
}
function update(id, body) {
  return save(id, Object.keys(FIELDS).filter((field) => body[field] !== undefined), body);
}
async function remove(id) {
  if (!isUuid(id)) return false;
  const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
  return rowCount > 0;
}
module.exports = { validate, findAll, findById, create, replace, update, remove };