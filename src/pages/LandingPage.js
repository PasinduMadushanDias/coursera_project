import React from "react";

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Background image placeholder */}
      <div
        className="background-image"
        style={{ height: "300px", background: "#e0ffe0" }}
      ></div>
      <h1>GreenLeaf Houseplants</h1>
      <p>
        Welcome to GreenLeaf! We offer a variety of beautiful houseplants to
        brighten your home and purify your air.
      </p>
      <a href="/products">
        <button>Get Started</button>
      </a>
    </div>
  );
}

export default LandingPage;
