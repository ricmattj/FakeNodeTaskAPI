const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Authorization middleware
const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Authorization header is required",
    });
  }

  // Check for Bearer token format or direct token
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.substring(7)
    : authHeader;

  if (token !== "12345") {
    return res.status(401).json({
      success: false,
      message: "Invalid authorization token",
    });
  }

  next();
};

// In-memory storage for tasks
let tasks = [
  {
    id: 1,
    title: "Sample Task 1",
    description: "This is a sample task",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Sample Task 2",
    description: "Another sample task",
    completed: true,
    createdAt: new Date().toISOString(),
  },
];
let nextId = 3;

// Helper function to find task by ID
const findTaskById = (id) => tasks.find((task) => task.id === parseInt(id));

// Routes

// GET /tasks - Get all tasks
app.get("/tasks", requireAuth, (req, res) => {
  res.json({
    success: true,
    data: tasks,
    count: tasks.length,
  });
});

// GET /tasks/:id - Get a specific task
app.get("/tasks/:id", requireAuth, (req, res) => {
  const task = findTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  res.json({
    success: true,
    data: task,
  });
});

// POST /tasks - Create a new task
app.post("/tasks", requireAuth, (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: "Title is required",
    });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || "",
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask,
    message: "Task created successfully",
  });
});

// PUT /tasks/:id - Update a task
app.put("/tasks/:id", requireAuth, (req, res) => {
  const task = findTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  const { title, description, completed } = req.body;

  // Update task properties
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;
  task.updatedAt = new Date().toISOString();

  res.json({
    success: true,
    data: task,
    message: "Task updated successfully",
  });
});

// DELETE /tasks/:id - Delete a task
app.delete("/tasks/:id", requireAuth, (req, res) => {
  const taskIndex = tasks.findIndex(
    (task) => task.id === parseInt(req.params.id)
  );

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.json({
    success: true,
    data: deletedTask,
    message: "Task deleted successfully",
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Task List API is running",
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Task List API running on port ${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET    /tasks      - Get all tasks`);
  console.log(`   GET    /tasks/:id  - Get specific task`);
  console.log(`   POST   /tasks      - Create new task`);
  console.log(`   PUT    /tasks/:id  - Update task`);
  console.log(`   DELETE /tasks/:id  - Delete task`);
  console.log(`   GET    /health     - Health check`);
});

module.exports = app;
