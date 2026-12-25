const express = require('express');
const tasksRouter = require('./routes/tasks.routes');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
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
      ],
    },
  });
});
app.use('/api/tasks', tasksRouter);
module.exports = app;