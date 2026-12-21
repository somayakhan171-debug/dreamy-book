import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Carousel from "../components/Carousel.jsx";
import BookCard from "../components/BookCard.jsx";
import { searchBooks } from "../services/bookApi.js";
export default function Home({ favorites, toggleFavorite }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    searchBooks("fantasy books", controller.signal)
      .then(setBooks)
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);
  return (
    <>
      <Carousel />
      <section className="intro-section section-space">
        <div className="container text-center">
          <p className="section-eyebrow">WELCOME, BOOK LOVER ✧</p>
          <h2>
            Every book opens a new <span>world.</span>
          </h2>
          <p className="section-description">
            Dreamy Book is your cozy corner to discover stories, explore
            authors, and save the books you love.
          </p>
          <Link to="/books" className="btn dreamy-btn">
            Find Your Book
          </Link>
        </div>
      </section>
      <section className="featured-section section-space">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">HANDPICKED FOR YOUR IMAGINATION</p>
              <h2>
                Featured <span>Books</span>
              </h2>
            </div>
            <Link to="/books" className="text-link">
              View all books <i className="bi bi-arrow-right" />
            </Link>
          </div>
          {loading ? (
            <div className="loading-state">
              <div className="spinner-border" role="status" />
              <p>Finding lovely books...</p>
            </div>
          ) : error ? (
            <div className="alert alert-warning">{error}</div>
          ) : books.length ? (
            <div className="row g-4">
              {books.slice(0, 8).map((book) => (
                <BookCard
                  key={book.key}
                  book={book}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <p className="text-center py-5">
              No featured books found right now.
            </p>
          )}
        </div>
      </section>
      <section className="quote-section">
        <div className="container text-center">
          <i className="bi bi-stars quote-icon" />
          <h2>One more chapter, one more dream.</h2>
          <p>Your next favorite book is waiting to be found.</p>
          <Link to="/favorites" className="btn dreamy-btn">
            My Bookshelf <i className="bi bi-heart ms-2" />
          </Link>
        </div>
      </section>
    </>
  );
}
