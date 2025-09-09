const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    ISBN: {
      type: String,
      unique: true,
      required: true,
    },
    availability: {
      type: String,
      enum: ["Available", "Checked Out", "Reserved"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

const bookModel = mongoose.model("Book", bookSchema);

module.exports = bookModel;
