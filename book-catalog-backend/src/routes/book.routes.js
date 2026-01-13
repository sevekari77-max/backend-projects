const express = require("express");
const router = express.Router();

const {
  createBook,
  getBooks,
  updateBook,
  deleteBook,
} = require("../controllers/book.controller");

// POST /books → create book
router.post("/", createBook);

// GET /books → list or search books
router.get("/", getBooks);

// PUT /books/:id → update book
router.put("/:id", updateBook);

// DELETE /books/:id → delete book
router.delete("/:id", deleteBook);

module.exports = router;
