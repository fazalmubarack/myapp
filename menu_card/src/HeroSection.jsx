import React from "react";

import bg from "./assets/bg-pattern.avif";
const HeroSection = () => {
  return (
    
    <section className="hero">
      <h1>MENU</h1>
      <p>
        "Taste takes a leap in our world! Explore food, drinks, and brunch."
      </p>

      <div className="menu-tabs">
        <button>FOOD</button>
        <button className="active">DRINKS</button>
        <button>BRUNCH</button>
      </div>
    </section>
  );
};

export default HeroSection;