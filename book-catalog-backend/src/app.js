const express = require("express");

const app = express();

// middleware
app.use(express.json());

// book routes
const bookRoutes = require("./routes/book.routes");
app.use("/books", bookRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Book Catalog API is running");
});

module.exports = app;
