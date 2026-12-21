import React from "react";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="dreamy-footer mt-auto">
      <div className="container text-center">
        <h5>
          <i className="bi bi-book-heart me-2" />
          Dreamy Book ✧
        </h5>
        <p>A little corner for people who love stories.</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/about">About</Link>
        </div>
        <small>Book data provided by Open Library.</small>
      </div>
    </footer>
  );
}
