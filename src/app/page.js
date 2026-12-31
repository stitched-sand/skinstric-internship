"use client";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [hoveredButton, setHoveredButton] = useState(null);

  return (
    <main className="landing-page">
      <header className="header">
        <div className="brand">
          <span>SKINSTRIC</span>
          <span className="intro">[ INTRO ]</span>
        </div>

        <span className="enter-code">ENTER CODE</span>
      </header>

      <section
        className={`hero ${hoveredButton ? `hover-${hoveredButton}` : ""}`}
      >
        <div className="hero-decoration hero-decoration-left"></div>
        <div className="hero-decoration hero-decoration-right"></div>
        <h1
          className={`hero-title ${hoveredButton ? `move-${hoveredButton}` : ""}`}
        >
          <span className="title-line title-line-first">Sophisticated</span>

          <span className="title-line title-line-second">skincare</span>
        </h1>

        <button
          className="hero-button discover-button"
          onMouseEnter={() => setHoveredButton("discover")}
          onMouseLeave={() => setHoveredButton(null)}
        >
          <span className="diamond">
            <span className="triangle triangle-left"></span>
          </span>
          <span className="button-label">DISCOVER A.I.</span>
        </button>

        <Link
          href="/testing"
          className="hero-button take-test-button"
          onMouseEnter={() => setHoveredButton("test")}
          onMouseLeave={() => setHoveredButton(null)}
        >
          <span className="button-label">TAKE TEST</span>
          <span className="diamond">
            <span className="triangle triangle-right"></span>
          </span>
        </Link>
      </section>

      <p className="description">
        SKINSTRIC DEVELOPED AN A.I. THAT CREATES A
        <br />
        HIGHLY-PERSONALIZED ROUTINE TAILORED TO
        <br />
        WHAT YOUR SKIN NEEDS.
      </p>
    </main>
  );
}
