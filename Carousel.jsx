import React from "react";
import { Link } from "react-router-dom";
const slides = [
  {
    eyebrow: "A LITTLE MAGIC IN EVERY PAGE",
    title: "Find your next favorite story.",
    text: "Explore new worlds, one book at a time.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "YOUR NEXT CHAPTER STARTS HERE",
    title: "Let your imagination wander.",
    text: "Search books from Open Library.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1800&q=85",
  },
  {
    eyebrow: "COLLECT STORIES YOU LOVE",
    title: "Build your dreamy bookshelf.",
    text: "Save your favorite books for another day.",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1800&q=85",
  },
];
export default function Carousel() {
  return (
    <div
      id="dreamyCarousel"
      className="carousel slide dreamy-carousel"
      data-bs-ride="carousel"
    >
      <div className="carousel-indicators">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            data-bs-target="#dreamyCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? "active" : ""}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
      <div className="carousel-inner">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={`carousel-item ${i === 0 ? "active" : ""}`}
          >
            <img
              src={slide.image}
              className="carousel-image"
              alt="Cozy books and reading"
            />
            <div className="carousel-shade" />
            <div className="carousel-caption">
              <p className="hero-eyebrow">{slide.eyebrow}</p>
              <h1>{slide.title}</h1>
              <p>{slide.text}</p>
              <Link to="/books" className="btn dreamy-btn">
                Explore Books <i className="bi bi-arrow-right ms-2" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#dreamyCarousel"
        data-bs-slide="prev"
        aria-label="Previous slide"
      >
        <span className="carousel-control-prev-icon" />
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#dreamyCarousel"
        data-bs-slide="next"
        aria-label="Next slide"
      >
        <span className="carousel-control-next-icon" />
      </button>
    </div>
  );
}
