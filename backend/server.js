require("dotenv").config();
const express = require("express");
const app = require("./src/app");
const db = require("./src/db/db");
const bodyParser = require("body-parser");

const PORT = process.env.PORT || 4000;

db();

app.listen(PORT, () => console.log(`Server Started at PORT ${PORT}`));
