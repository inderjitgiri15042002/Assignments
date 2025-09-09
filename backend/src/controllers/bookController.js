const Book = require("../models/book.model");

async function addBook(req, res) {
  try {
    console.log(req.body);
    const { title, author, ISBN } = req.body;

    if (!title || !author || !ISBN) {
      return res.status(400).json({
        success: false,
        message: "All fields are Required",
      });
    }

    const isAvailable = await Book.findOne({ ISBN });

    if (isAvailable) {
      return res.status(400).json({
        success: false,
        message: "This book is already Available",
      });
    }
    const newBook = await Book.create({
      title,
      author,
      ISBN,
    });

    res.status(201).json({
      success: true,
      message: "Book Successfully created",
      book: newBook,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function getBooks(req, res) {
  try {
    const books = await Book.find({});

    if (books.length < 1) {
      return res.json({
        message: "No Book is Present",
      });
    }

    res.status(200).json({
      success: true,
      allBooks: {
        books,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal Server Errro",
    });
  }
}

async function getBook(req, res) {
  try {
    const isbn = req.params.isbn;

    console.log(isbn);

    const book = await Book.findOne({ ISBN: isbn });

    console.log(book);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found with this ISBN",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book is Found",
      book: book,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
}

async function updateBook(req, res) {
  try {
    const isbn = req.params.isbn;
    const updates = req.body;

    const updatedBook = await Book.findOneAndUpdate({ ISBN: isbn }, updates, {
      new: true,
    });

    console.log(updateBook);

    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found with this ISBN",
      });
    }
    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      book: updatedBook,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
}
async function deleteBook(req, res) {
  try {
    const isbn = req.params.isbn;

    const deletedBook = await Book.findOneAndDelete({ ISBN: isbn });

    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: "Book not found with this ISBN",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      book: deletedBook,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message,
    });
  }
}

module.exports = {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
};
