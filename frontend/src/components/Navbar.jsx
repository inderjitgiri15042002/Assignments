import { Link } from "react-router-dom";
import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <div>
        <Link to="/" className="mr-4">
          Home
        </Link>
        <Link to="/add-book">Add Book</Link>
      </div>
      <div>
        <Link to="/login" className="mr-2">
          Login
        </Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}
