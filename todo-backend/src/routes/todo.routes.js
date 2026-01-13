const express = require("express");
const router = express.Router();

const {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  markAsRead,
} = require("../controllers/todo.controller");

// POST /todos → create todo
router.post("/", createTodo);

// GET /todos → get all todos
router.get("/", getTodos);

// PUT /todos/:id → update todo
router.put("/:id", updateTodo);

// DELETE /todos/:id → delete todo
router.delete("/:id", deleteTodo);

// PATCH /todos/:id/read → mark as completed
router.patch("/:id/read", markAsRead);

module.exports = router;
