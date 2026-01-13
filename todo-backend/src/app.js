const express = require("express");

const app = express();

// middleware
app.use(express.json());

// routes
const todoRoutes = require("./routes/todo.routes");
app.use("/todos", todoRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Todo API is running");
});

module.exports = app;
