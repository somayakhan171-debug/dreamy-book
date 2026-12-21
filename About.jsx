import React from "react";
export default function About() {
  return (
    <main className="inner-page">
      <section className="page-hero compact-hero">
        <div className="container text-center">
          <p className="section-eyebrow">A SMALL NOTE FROM US</p>
          <h1>
            About <span>Dreamy Book</span> ✧
          </h1>
          <p>Good books, softer days, brighter dreams.</p>
        </div>
      </section>
      <section className="container section-space">
        <div className="about-panel">
          <div className="about-icon">
            <i className="bi bi-book-heart"></i>
          </div>
          <h2>A home for every book lover.</h2>
          <p>
            Dreamy Book is a responsive book discovery website designed to help
            readers search for books, explore book details, and save their
            favorite stories.
          </p>
          <p>
            We use the Open Library API to access book information and help
            readers discover titles from different authors and genres.
          </p>
          <p>
            Our goal is to make discovering your next favorite book simple,
            enjoyable, and dreamy.
          </p>
        </div>
      </section>
    </main>
  );
}
