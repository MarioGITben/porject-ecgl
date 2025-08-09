import React from "react";
import School from "../images/school_bg.png"; // Update with your image path
const courses_programs = () => {
  return (
    <>
      <div className="courses-programs">
        <h2 className="text-gray-900">
          <span>15</span> Courses and programs for you
        </h2>
        <p>Take control of your tomorrow-earn your degree on your terms.</p>
        <p>Your future is what shapes you, your journey starts here.</p>
        <div className="card-section">
          <div className="left-card">
            <div className="left-section">
              <img src={School} alt="" />
            </div>
            <div className="right-section">
              <div className="contents">
                <h3>College Admission portal</h3>
                <p>
                  Fill out and submit the required application form for
                  admission.
                </p>
                <a
                  className="hidden lg:inline-block mx-3 py-2 px-6 bg-blue-500 hover:bg-blue-600 text-sm text-white font-bold rounded-xl transition duration-200"
                  href="#"
                >
                  Enroll Now
                </a>
              </div>
            </div>
          </div>
          <div className="right-card">
            <div className="left-section">
              <img src={School} alt="" />
            </div>
            <div className="right-section">
              <div className="contents">
                <h3>College academic offers</h3>
                <p>
                  Explore our diverse range of academic programs and find the
                  right fit for you.
                </p>
                <a
                  className="hidden lg:inline-block mx-3 py-2 px-6 bg-blue-500 hover:bg-blue-600 text-sm text-white font-bold rounded-xl transition duration-200"
                  href="/academics"
                >
                  Learn more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default courses_programs;
