"use client";

import { useState } from "react";
import Link from "next/link";

export default function Testing() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [currentStep, setCurrentStep] = useState("name");

  function handleKeyDown(event) {
    if (event.key === "Enter" && currentStep === "name") {
      if (name.trim() === "") return;

      setCurrentStep("location");
    }
  }

  return (
    <main className="testing-page">
      <header className="header">
        <div className="brand">
          <span>SKINSTRIC</span>
          <span className="intro">[ INTRO ]</span>
        </div>

        <span className="enter-code">ENTER CODE</span>
      </header>

      <p className="testing-instruction">TO START ANALYSIS</p>

      <section className="testing-content">
        <div className="testing-decoration testing-decoration-inner"></div>
        <div className="testing-decoration testing-decoration-middle"></div>
        <div className="testing-decoration testing-decoration-outer"></div>

        <div className="testing-input-container">
          <label htmlFor="name">CLICK TO TYPE</label>

          <input
            id="name"
            type="text"
            placeholder={
              currentStep === "name"
                ? "Introduce Yourself"
                : "your city name"
            }
            value={currentStep === "name" ? name : location}
            onChange={(event) => {
              if (currentStep === "name") {
                setName(event.target.value);
              } else {
                setLocation(event.target.value);
              }
            }}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>
      </section>

      <Link href="/" className="back-button">
        <span className="back-diamond">
          <span className="back-triangle"></span>
        </span>
        <span>BACK</span>
      </Link>
    </main>
  );
}