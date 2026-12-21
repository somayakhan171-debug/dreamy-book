import React from "react";
import { Link } from "react-router-dom";
import { getCover } from "../services/bookApi.js";

export default function BookCard({ book, favorites = [], toggleFavorite }) {
  const isFavorite = favorites.some((item) => item.key === book.key);
  const cover = getCover(book, "M");
  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
      <article className="book-card h-100">
        <div className="book-cover-wrap">
          {cover ? (
            <img
              className="book-cover"
              src={cover}
              alt={`${book.title || "Book"} cover`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className="cover-placeholder"
            style={{ display: cover ? "none" : "flex" }}
          >
            <i className="bi bi-book-half" />
            <span>{book.title || "Untitled"}</span>
          </div>
          <button
            type="button"
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={() => toggleFavorite(book)}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <i className={`bi ${isFavorite ? "bi-heart-fill" : "bi-heart"}`} />
          </button>
        </div>
        <div className="book-info">
          <h3>{book.title || "Untitled"}</h3>
          <p className="book-author">
            <i className="bi bi-person me-2" />
            {book.author_name?.join(", ") || "Unknown author"}
          </p>
          <p className="book-year">
            <i className="bi bi-calendar3 me-2" />
            {book.first_publish_year || "Year unknown"}
          </p>
          <p className="book-year">
            <i className="bi bi-collection me-2" />
            {Number.isFinite(book.edition_count)
              ? `${book.edition_count} editions`
              : "Edition count unavailable"}
          </p>
          <Link
            className="btn btn-details"
            to={`/book/${encodeURIComponent(book.key.replace(/^\/+/, ""))}`}
          >
            View Details <i className="bi bi-arrow-right ms-2" />
          </Link>
        </div>
      </article>
    </div>
  );
}
