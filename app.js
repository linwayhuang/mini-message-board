const express = require("express");
const app = express();
const path = require("path");

// Routers
const indexRouter = require("./routes/index");
const newRouter = require("./routes/new");

// Error handler
const notFound = require("./errors/notFound");

// Setup view engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Routes
app.use("/", indexRouter);
app.use("/new", newRouter);

// 404 handler
app.use(notFound);

// Start server
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
