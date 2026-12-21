import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ favoriteCount = 0 }) {
  return (
    <nav className="navbar navbar-expand-lg dreamy-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-logo" to="/">
          <i className="bi bi-book-half me-2" />
          Dreamy Book <span>✧</span>
          <small>Good books, softer days, brighter dreams.</small>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <div className="navbar-nav ms-auto align-items-lg-center">
            <NavLink end className="nav-link" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link" to="/books">
              Books
            </NavLink>
            <NavLink className="nav-link" to="/favorites">
              <i className="bi bi-heart-fill me-1" />
              Favorites ({favoriteCount})
            </NavLink>
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
