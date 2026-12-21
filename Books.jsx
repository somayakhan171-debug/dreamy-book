import React from "react";
import { useEffect, useState } from "react";
import BookCard from "../components/BookCard.jsx";
import { searchBooks } from "../services/bookApi.js";
export default function Books({ favorites, toggleFavorite }) {
  const [query, setQuery] = useState("harry potter");
  const [searchTerm, setSearchTerm] = useState("harry potter");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    searchBooks(searchTerm, controller.signal)
      .then(setBooks)
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(e.message || "Something went wrong.");
          setBooks([]);
        }
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [searchTerm]);
  function handleSearch(e) {
    e.preventDefault();
    const value = query.trim();
    if (value && value !== searchTerm) setSearchTerm(value);
    else if (value) setSearchTerm(`${value} `);
  }
  return (
    <main className="inner-page">
      <section className="page-hero compact-hero">
        <div className="container text-center">
          <p className="section-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>
            Discover your <span>next favorite book.</span>
          </h1>
          <p>Search by book title, author, or keyword.</p>
          <form className="search-form" onSubmit={handleSearch}>
            <i className="bi bi-search search-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try Harry Potter, fantasy, romance..."
              aria-label="Search books"
              required
            />
            <button className="btn dreamy-btn" type="submit">
              Search
            </button>
          </form>
        </div>
      </section>
      <section className="container section-space">
        <div className="section-heading">
          <div>
            <h2>Search Results</h2>
            <p className="text-muted mb-0">
              Showing results for “{searchTerm.trim()}”
            </p>
          </div>
          <span className="results-badge">
            <i className="bi bi-book me-2" />
            {books.length} books (limit 12)
          </span>
        </div>
        {loading ? (
          <div className="loading-state">
            <div className="spinner-border" role="status" />
            <p>Looking for your books...</p>
          </div>
        ) : error ? (
          <div className="alert alert-warning" role="alert">
            {error}
          </div>
        ) : books.length ? (
          <div className="row g-4">
            {books.map((book) => (
              <BookCard
                key={book.key}
                book={book}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <i className="bi bi-journal-x" />
            <h3>No books found</h3>
            <p>Try another title or keyword.</p>
          </div>
        )}
      </section>
    </main>
  );
}
