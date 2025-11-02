import React from "react";
import "./Sidedots.css";

const SideDots = ({ current, onDotClick }) => {
  const sections = ["home", "about", "services", "contact"];

  return (
    <div className="side-dots">
      {sections.map((section) => (
        <div
          key={section}
          className={`dot ${current === section ? "active" : ""}`}
          onClick={() => onDotClick(section)}
          title={section.charAt(0).toUpperCase() + section.slice(1)}
        ></div>
      ))}
    </div>
  );
};

export default SideDots;
