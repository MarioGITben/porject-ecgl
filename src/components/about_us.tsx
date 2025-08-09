import React, { useEffect, useState } from "react";
import AboutImage from "../images/about-img.webp"; // Replace with actual image path
const About_us = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`,
  };
  return (
    <>
      <div className="about-us">
        <div className="parallax-bg" style={parallaxStyle}></div>
        <div className="about-section mt-12">
          <div className="left-about-card">
            <div className="about-img-section">
              <img src={AboutImage} alt="" />
            </div>
          </div>
          <div className="right-about-card">
            <h2>Elden College of Goon Lord - Gooner lord</h2>
            <p>
              Challenge yourself. Break boundaries. Graduate ready to lead. With
              industry-aligned programs and expert faculty, College of St.Bellen
              prepares you not just for a career, but for a lifetime of success.
            </p>
            <a
              className="hidden lg:inline-block py-2 px-6 bg-blue-500 hover:bg-blue-600 text-sm text-white font-bold rounded-xl transition duration-200"
              href="#"
            >
              About us
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default About_us;
