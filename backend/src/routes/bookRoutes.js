const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");
const { authUserMiddleware } = require("../middlewares/auth.middleware");

// ---------- GET -------------
router.get("/", getBooks);
router.get("/:isbn", getBook);

// ---------- POST ROUTE [PROTECTED] -------------
router.post("/", authUserMiddleware, addBook);

// ---------- PUT ------------
router.put("/:isbn", updateBook);

// ---------- DELETE Router [PROTECTED] ------------
router.delete("/:isbn", authUserMiddleware, deleteBook);

module.exports = router;
