const express = require('express');
const tasksRouter = require('./routes/tasks.routes');
const subtasksRouter = require('./routes/subtasks.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const { notFound, methodNotAllowed } = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const app = express();
app.use(requestId);
app.use(logger);
app.use(express.json());
app.route('/')
  .get((req, res) => {
    res.json({
      data: {
        name: 'Kalybek Zhumabekov',
        group: 'SE-2533',
        variant: 0,
        resource: 'tasks',
        endpoints: [
          'GET /api/tasks',
          'GET /api/tasks/:id',
          'POST /api/tasks',
          'PUT /api/tasks/:id',
          'PATCH /api/tasks/:id',
          'DELETE /api/tasks/:id',
          'GET /api/tasks/:id/subtasks',
          'POST /api/tasks/:id/subtasks',
          'DELETE /api/tasks/:id/subtasks/:relatedId',
          'GET /api/tasks/:id/holiday',
        ],
      },
    });
  })
  .all(methodNotAllowed('GET'));
app.use('/api/tasks/:id/subtasks', subtasksRouter);
app.use('/api/tasks', tasksRouter);
app.use(notFound);
app.use(errorHandler);
module.exports = app;