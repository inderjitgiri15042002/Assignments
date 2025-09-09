import React from "react";

export default function BookCard({ book }) {
  return (
    <div className="border p-4  rounded shadow">
      <h2 className="font-bold">{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>ISBN: {book.ISBN}</p>
      <p>Status: {book.availability}</p>
    </div>
  );
}
