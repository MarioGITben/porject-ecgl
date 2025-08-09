import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "../styles/academicPage.css";

const programs = [
  "College of Computer and Information Sciences",
  "College of Tourism and Hospitality Management",
  "College of Accountancy and Finance",
  "College of Education",
  "College of Arts",
];
const programs_desc = {
  [programs[0]]: [
    "Bachelor of Science in Computer Science.",
    "Bachelor of Science in Information Technology.",
  ],
  [programs[1]]: [
    "Bachelor of Science in Tourism Management.",
    "Bachelor of Science in Hospitality Management.",
  ],
  [programs[2]]: [
    "Bachelor of Science in Accountancy.",
    "Bachelor of Science in Management Accounting.",
    "Bachelor of Science in Business Administration.",
  ],
  [programs[3]]: [
    "Bachelor of Secondary Education major in English.",
    "Bachelor of Secondary Education major in Mathematics.",
    "Bachelor of Secondary Education major in Science.",
  ],
  [programs[4]]: [
    "Bachelor of Fine Arts in Visual Arts.",
    "Bachelor of Fine Arts in Music.",
    "Bachelor of Fine Arts in Theater.",
  ],
  
};

const Main = () => {
  const [scrollY, setScrollY] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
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
      <Navbar />
      <div className="academic-page">
        <div className="parallax-bg-academic" style={parallaxStyle}></div>
        <div className="head-title">
          <h1 className=" poppins-bold text-white text-center mt-30">
            College Academic Programs
          </h1>
        </div>
        <div className="programs-section bg-white p-5 shadow-lg">
          <h2 className="mt-10">
            <span className="text-blue-500 poppins-bold">
              ELDEN COLLEGE OF GOON LORD
            </span>{" "}
            UNDERGRADUATE <span className="gold poppins-bold">PROGRAMS</span>
          </h2>

          <p className="programs-desc m-auto">
            Discover your passion and shape your future at ECGL! With a wide
            range of programs, from creative fields like Architecture and Arts
            to technical disciplines like Engineering and Information
            Technology, you'll find the perfect fit.
          </p>
          <div className="programs-accordion">
            {programs.map((prog, idx) => (
              <div
                className={`accordion-item${openIndex === idx ? " open" : ""}`}
                key={prog}
              >
                <button
                  className="accordion-title"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  aria-expanded={openIndex === idx}
                  aria-controls={`panel-${idx}`}
                  id={`accordion-${idx}`}
                >
                  {prog.toUpperCase()}
                  <span className="accordion-icon">
                    {openIndex === idx ? "−" : "+"}
                  </span>
                </button>
                <div
                  className="accordion-panel"
                  id={`panel-${idx}`}
                  role="region"
                  aria-labelledby={`accordion-${idx}`}
                  style={{ display: openIndex === idx ? "block" : "none" }}
                >
                  <ul className="programs-list">
                    {programs_desc[prog].map((desc, descIdx) => (
                      <li key={descIdx} className="program-item">
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default Main;
