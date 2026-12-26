# Assignment 2: Web Application Architecture with Express
- Full name: Zhumabekov Kalybek
- Group: SE-2533
- Last digit of student ID: 0
- Variant: 0 (Tasks, `/api/tasks`, filter by `status`)
## Install and run
```bash
npm install
npm start
npm run dev
```
The server runs on `process.env.PORT`, or 3000 if it is not set.
## Endpoints
| Method | Path | Description |
|---|---|---|
| GET | `/` | API info |
| GET | `/api/tasks` | List tasks, optional `?status=` filter |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Replace a task |
| PATCH | `/api/tasks/:id` | Update the fields sent |
| DELETE | `/api/tasks/:id` | Delete a task |
## Architecture
A request first gets an ID and is registered by the logger, then `express.json()` parses its body. The router matches the method and path, and for POST, PUT and PATCH runs the validation middleware. The controller reads `req`, calls the model and sends the JSON response. The model holds the validation rules and reads and writes `data/tasks.json`. Unknown paths go to the not-found middleware, and errors go to the central error handler.
## What Express replaced
1. Creating the server with `http.createServer`.
2. Parsing the URL and matching method and path by hand, including `:id`.
3. Reading the request body from the stream and calling `JSON.parse`.
4. Parsing query parameters, now available in `req.query`.
5. Setting headers and serializing JSON by hand, now done by `res.status().json()`.
## AI usage statement
I used AI only as a learning assistant and for debugging my code. I used it to identify and fix errors in my code, learn new concepts and technologies, and better understand topics that were unfamiliar to me. When I faced confusing or difficult situations, I asked AI to explain them step by step so I could understand the problem and solve it myself. AI was used as a support tool for learning