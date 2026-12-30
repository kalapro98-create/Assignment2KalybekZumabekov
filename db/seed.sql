INSERT INTO tasks (id, title, status, due_date) VALUES
  ('7a1f3c2e-1b4d-4e8a-9c31-2f5b8d6a1e01', 'Set up Express project', 'done', '2026-12-26'),
  ('7a1f3c2e-1b4d-4e8a-9c31-2f5b8d6a1e02', 'Write task model', 'in-progress', '2026-12-27'),
  ('7a1f3c2e-1b4d-4e8a-9c31-2f5b8d6a1e03', 'Add controllers and routes', 'todo', '2026-12-28'),
  ('7a1f3c2e-1b4d-4e8a-9c31-2f5b8d6a1e04', 'Write middleware', 'todo', '2027-01-01'),
  ('7a1f3c2e-1b4d-4e8a-9c31-2f5b8d6a1e05', 'Prepare for defense', 'todo', '2027-01-10');

INSERT INTO subtasks (task_id, title, done)
SELECT ('7a1f3c2e-1b4d-4e8a-9c31-2f5b8d6a1e0' || t)::uuid, s, s = 'Plan'
FROM generate_series(1, 5) AS t, unnest(ARRAY['Plan', 'Check']) AS s;