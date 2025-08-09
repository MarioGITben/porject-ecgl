import React, { useEffect, useState } from "react";
import Girl_image from "../images/school_girl-removebg-preview.png";
const Main = () => {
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
      <div className="main">
        <div className="parallax-bg" style={parallaxStyle}></div>
        <div className="mx-5 content-wrapper">
          <div className="right-box">
            
            <h2 className="mt-30">
              <span className="poppins-semibold">Preparing students</span>
              <br />
              <span className="poppins-semibold">
                For successful careers, shape your future.
              </span>
            </h2>
            <button className="enroll-btn bg-blue-500 hover:bg-blue-600">Learn more</button>
          </div>
          <div className="left-box">
            <div className="ms-9 img ">
              <img src={Girl_image}  alt="Girl" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
