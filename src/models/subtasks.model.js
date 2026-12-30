const pool = require('../db');
const isUuid = require('./isUuid');
const COLUMNS = 'id, title, done, created_at AS "createdAt"';
function validate(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return ['request body must be a JSON object'];
  }
  const errors = [];
  const { title, done } = body;
  if (typeof title !== 'string' || !title.trim() || title.length > 100) {
    errors.push('title is required and must be a string of 1-100 characters');
  }
  if (done !== undefined && typeof done !== 'boolean') errors.push('done must be a boolean');
  return errors;
}
async function findByTask(taskId) {
  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM subtasks WHERE task_id = $1 ORDER BY created_at, id`, [taskId]);
  return rows;
}
async function create(taskId, { title, done = false }) {
  const { rows } = await pool.query(
    `INSERT INTO subtasks (task_id, title, done) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [taskId, title, done]);
  return rows[0];
}
async function remove(taskId, id) {
  if (!isUuid(taskId) || !isUuid(id)) return false;
  const { rowCount } = await pool.query(
    'DELETE FROM subtasks WHERE id = $1 AND task_id = $2', [id, taskId]);
  return rowCount > 0;
}
module.exports = { validate, findByTask, create, remove };