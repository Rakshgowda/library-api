const Book = require('../models/Book');

// GET ALL BOOKS (with filter + pagination)
exports.getAllBooks = async (req, res) => {
  try {
    const { author, genre, available, page = 1, limit = 10 } = req.query;

    // Build filter object
    let filter = {};

    if (author) filter.author = author;
    if (genre) filter.genre = genre;
    if (available !== undefined) filter.available = available === 'true';

    const books = await Book.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      total: books.length,
      page: Number(page),
      limit: Number(limit),
      books
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD BOOK (Admin Only)
exports.addBook = async (req, res) => {
  try {
    const { title, author, genre, available } = req.body;

    const book = new Book({
      title,
      author,
      genre,
      available: available !== undefined ? available : true
    });

    const newBook = await book.save();
    res.status(201).json(newBook);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};