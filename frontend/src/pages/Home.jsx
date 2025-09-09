import React, { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

const Home = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const res = await axios.get("http://localhost:5000/api/books", {
        withCredentials: true,
      });

      console.log(res);

      const data = res.data.allBooks.books;
      console.log("Books:", data);

      setBooks(data);
    };

    fetchBooks();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Books</h1>
      <ul className="list-disc pl-5 flex flex-col gap-3">
        {books.length > 0 ? (
          books.map((book) => <BookCard key={book.ISBN} book={book} />)
        ) : (
          <p>No books found.</p>
        )}
      </ul>
    </div>
  );
};

export default Home;
