import React from "react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard.jsx";
export default function Favorites({ favorites, toggleFavorite }) {
  return (
    <main className="inner-page">
      <section className="page-hero compact-hero">
        <div className="container text-center">
          <p className="section-eyebrow">YOUR PERSONAL BOOKSHELF ✧</p>
          <h1>
            Books close to your <span>heart.</span>
          </h1>
          <p>All the stories you've saved in one cozy place.</p>
        </div>
      </section>
      <section className="container section-space">
        <div className="section-heading">
          <h2>My Favorites</h2>
          <span className="results-badge">{favorites.length} saved</span>
        </div>
        {favorites.length ? (
          <div className="row g-4">
            {favorites.map((book) => (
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
            <i className="bi bi-heart" />
            <h3>Your bookshelf is waiting</h3>
            <p>Tap the heart on any book to save it here.</p>
            <Link to="/books" className="btn dreamy-btn">
              Explore Books
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
