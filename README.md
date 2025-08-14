# Task List API

A simple ExpressJS API for managing a task list with CRUD operations. All data is stored in memory.

## Features

- ✅ Create, Read, Update, Delete tasks
- 📝 In-memory storage (data resets on server restart)
- 🔄 CORS enabled for frontend integration
- 📊 JSON responses with consistent format
- ❤️ Health check endpoint

## Installation

```bash
npm install
```

## Usage

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Get All Tasks

```
GET /tasks
```

### Get Specific Task

```
GET /tasks/:id
```

### Create New Task

```
POST /tasks
Content-Type: application/json

{
  "title": "Task title",
  "description": "Task description (optional)"
}
```

### Update Task

```
PUT /tasks/:id
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

### Delete Task

```
DELETE /tasks/:id
```

### Health Check

```
GET /health
```

## Example Usage

### Create a task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Node.js", "description": "Complete the Express tutorial"}'
```

### Get all tasks

```bash
curl http://localhost:3000/tasks
```

### Update a task

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

### Delete a task

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## Response Format

All responses follow this format:

```json
{
  "success": true|false,
  "data": {...},
  "message": "Optional message",
  "count": "Number of items (for lists)"
}
```

## Task Object Structure

```json
{
  "id": 1,
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```
