const mongoose = require("mongoose");

async function connectDB() {
  mongoose
    .connect(`${process.env.MONGODB_URL}`)
    .then(() => {
      console.log("MongoDB Connected");
    })
    .catch((err) => {
      console.err("MongoDB Connection Error:", err);
    });
}

module.exports = connectDB;
