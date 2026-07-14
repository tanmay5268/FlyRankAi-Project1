# Task Manager API

A simple CRUD API for managing tasks, built with Node.js and Express. Features a web UI and interactive Swagger documentation.

## Features

- **Full CRUD operations** on tasks (Create, Read, Update, Delete)
- **In-memory storage** (data resets on server restart)
- **Input validation** with proper HTTP status codes
- **Web UI** at `/` for interactive task management
- **Swagger UI** at `/docs` for API exploration and testing

## Quick Start

```bash
# Install dependencies
npm install

# Start the server
node server.js
```

Server runs at: `http://localhost:3000`  
Swagger UI at: `http://localhost:3000/docs`

## API Endpoints

| Method | Endpoint | Description | Success | Error |
|--------|----------|-------------|---------|-------|
| GET | `/` | API info | 200 | - |
| GET | `/health` | Health check | 200 | - |
| GET | `/tasks` | List all tasks | 200 | - |
| GET | `/tasks/:id` | Get single task | 200 | 404 |
| POST | `/tasks` | Create task | 201 | 400 |
| PUT | `/tasks/:id` | Update task | 200 | 400, 404 |
| DELETE | `/tasks/:id` | Delete task | 204 | 404 |

### Task Object

```json
{
  "id": 1,
  "title": "Buy milk",
  "done": false
}
```

## Example Usage

### Create a task
```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express"}'
```

**Response:**
```
HTTP/1.1 201 Created
Content-Type: application/json

{"id":4,"title":"Learn Express","done":false}
```

### List all tasks
```bash
curl -i http://localhost:3000/tasks
```

### Get a single task
```bash
curl -i http://localhost:3000/tasks/1
```

### Update a task
```bash
curl -i -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Express.js", "done": true}'
```

### Delete a task
```bash
curl -i -X DELETE http://localhost:3000/tasks/1
```

## Error Responses

All errors return JSON with an `error` field:

```json
{ "error": "title is required" }    // 400 Bad Request
{ "error": "Task 99 not found" }    // 404 Not Found
```

## Swagger UI

Visit `http://localhost:3000/docs` for interactive API documentation with "Try it out" functionality.

![Swagger UI](docs/swagger-screenshot.png)

## Project Structure

```
TaskManager/
├── server.js          # Express server with all routes
├── openapi.json       # OpenAPI 3.0 specification
├── package.json       # Dependencies
├── public/            # Static web UI
│   ├── index.html
│   ├── styles.css
│   └── app.js
└── README.md
```

## Git History

Commits follow the assignment stages:

```
Stage 0: hello server
Stage 1: root and health endpoints
Stage 2: read endpoints with 404
Stage 3: create with validation
Stage 4: full CRUD
Stage 5: Swagger UI
Stage 6: publish and docs
```

## Tech Stack

- **Node.js** + **Express** - Web framework
- **swagger-ui-express** - Swagger UI integration
- **Vanilla JS/CSS** - Frontend (no build step)

## License

MIT