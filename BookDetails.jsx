import React from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookDetails } from "../services/bookApi.js";
export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setBook(null);
    getBookDetails(id, controller.signal)
      .then(setBook)
      .catch((e) => {
        if (e.name !== "AbortError")
          setError(e.message || "Could not load this book.");
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [id]);
  if (loading)
    return (
      <div className="loading-state section-space">
        <div className="spinner-border" role="status" />
        <p>Opening your book...</p>
      </div>
    );
  if (error || !book)
    return (
      <main className="container section-space text-center">
        <h2>We couldn't find that book.</h2>
        <p>{error}</p>
        <Link to="/books" className="btn dreamy-btn">
          Back to Books
        </Link>
      </main>
    );
  const cover = book.coverId
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg`
    : "";
  return (
    <main className="container section-space">
      <Link to="/books" className="back-link">
        <i className="bi bi-arrow-left me-2" />
        Back to Books
      </Link>
      <div className="details-panel row g-4 g-lg-5 mt-3">
        <div className="col-12 col-md-4 text-center">
          {cover ? (
            <img
              src={cover}
              alt={`${book.title} cover`}
              className="details-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className="details-cover-placeholder"
            style={{ display: cover ? "none" : "flex" }}
          >
            <i className="bi bi-book-half" />
            <span>{book.title}</span>
          </div>
        </div>
        <div className="col-12 col-md-8">
          <p className="section-eyebrow">A STORY WAITING FOR YOU ✧</p>
          <h1 className="details-title">{book.title}</h1>
          <p className="details-author">
            <i className="bi bi-person me-2" />
            {book.authors.length
              ? book.authors.join(", ")
              : "Author information unavailable"}
          </p>
          <hr />
          <h3>About this book</h3>
          <p className="details-description">{book.description}</p>
          <div className="details-meta">
            <p>
              <strong>Publisher:</strong>{" "}
              {book.publishers.join(", ") || "Not available"}
            </p>
            <p>
              <strong>Published date:</strong> {book.publishDate}
            </p>
            <p>
              <strong>Subjects:</strong>{" "}
              {book.subjects.slice(0, 8).join(", ") || "Not available"}
            </p>
            <p>
              <strong>Edition records checked:</strong> {book.editionCount}
            </p>
          </div>
          <a
            className="btn dreamy-btn"
            href={`https://openlibrary.org${book.key}`}
            target="_blank"
            rel="noreferrer"
          >
            View on Open Library <i className="bi bi-box-arrow-up-right ms-2" />
          </a>
        </div>
      </div>
    </main>
  );
}
