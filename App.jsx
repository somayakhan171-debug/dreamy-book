import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import Favorites from "./pages/Favorites.jsx";
import About from "./pages/About.jsx";
const STORAGE_KEY = "dreamyBookFavoritesV1";
function AppContent() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      /* Storage may be disabled by the browser. */
    }
  }, [favorites]);
  function toggleFavorite(book) {
    setFavorites((current) =>
      current.some((item) => item.key === book.key)
        ? current.filter((item) => item.key !== book.key)
        : [...current, book],
    );
  }
  return (
    <div className="app-shell">
      <Navbar favoriteCount={favorites.length} />
      <Routes>
        <Route
          path="/"
          element={
            <Home favorites={favorites} toggleFavorite={toggleFavorite} />
          }
        />
        <Route
          path="/books"
          element={
            <Books favorites={favorites} toggleFavorite={toggleFavorite} />
          }
        />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route
          path="/favorites"
          element={
            <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
          }
        />
        <Route path="/about" element={<About />} />
        <Route
          path="*"
          element={
            <main className="container section-space text-center">
              <h1>404 — Page not found</h1>
              <Link to="/" className="btn dreamy-btn mt-3">
                Back Home
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
