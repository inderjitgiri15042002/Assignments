const express = require("express");
const bookRoutes = require("./routes/bookRoutes");
const userRouters = require("./routes/userRouters");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello To Library Mangament System");
});

app.use("/api/books", bookRoutes);
app.use("/auth/user", userRouters);

module.exports = app;
