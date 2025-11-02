import React from "react";
import "./Bottomnav.css";

const BottomNav = ({ current, onScroll }) => {
  const handlePrev = () => {
    const sections = ["home", "about", "services", "contact"];
    const currentIndex = sections.indexOf(current);
    if (currentIndex > 0) onScroll(sections[currentIndex - 1]);
  };

  const handleNext = () => {
    const sections = ["home", "about", "services", "contact"];
    const currentIndex = sections.indexOf(current);
    if (currentIndex < sections.length - 1) onScroll(sections[currentIndex + 1]);
  };

  return (
    <div className="bottom-nav">
      <div className="prev" onClick={handlePrev}>
        Prev
      </div>
      <div className="next" onClick={handleNext}>
        Next
      </div>
    </div>
  );
};

export default BottomNav;
