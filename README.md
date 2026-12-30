# Assignment 3: API and Database Integration with PostgreSQL
- Full name: Zhumabekov Kalybek
- Group: SE-2533
- Last digit of student ID: 0 (variant 0: tasks, subtasks, filter by `status`)

## Setup
```bash
psql -U postgres -c "CREATE DATABASE tasks_db;"
psql -U postgres -d tasks_db -f db/schema.sql
psql -U postgres -d tasks_db -f db/seed.sql
cp .env.example .env    # then set your password
npm install
npm start
```
## ER diagram
![ER diagram](docs/er-diagram.png)
## Endpoints
| Method | Path |
|---|---|
| GET | `/` |
| GET, POST | `/api/tasks` (optional `?status=`) |
| GET, PUT, PATCH, DELETE | `/api/tasks/:id` |
| GET, POST | `/api/tasks/:id/subtasks` |
| DELETE | `/api/tasks/:id/subtasks/:relatedId` |
| GET | `/api/tasks/:id/holiday` |
## External API
`GET https://date.nager.at/api/v3/PublicHolidays/{year}/KZ`
Returned fields: `date`, `isHoliday`, `holidayName`.
| Failure | Status |
|---|---|
| Task not found, no due date, no data for the year | 404 |
| Service fails or returns an error | 502 |
| No answer in 5 seconds | 504 |
## Changes since Assignment 2
- `models/tasks.model.js` uses SQL instead of the JSON file.
- New: `db.js`, `db/`, `models/isUuid.js`, subtasks model, controller and routes, `services/`.
- `tasks.controller.js` only gained subtasks in `getOne` and the holiday handler, because the model kept the same functions.
- `errorHandler.js` handles service errors, `app.js` mounts the subtasks router.
## Postman Runner
![Runner](docs/runner.png)
## AI usage statement
I used AI only as a learning assistant and for debugging my code. I used it to identify and fix errors in my code, learn new concepts and technologies, and better understand topics that were unfamiliar to me. When I faced confusing or difficult situations, I asked AI to explain them step by step so I could understand the problem and solve it myself. AI was used as a support tool for learning