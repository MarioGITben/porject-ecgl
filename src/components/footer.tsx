import React from "react";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-cta">
        <span>READY TO TAKE THE NEXT STEP AND BE A PART OF OUR SCHOOL?</span>
        <a
          className="hidden poppins-semibold lg:inline-block mx-3 py-3 px-10 bg-blue-600 hover:bg-blue-500 text-sm text-white font-bold rounded-xl transition duration-200"
          href="#"
        >
          Get Started
        </a>
      </div>
      <div className="footer-main">
        <div className="footer-col footer-img">
          {/* Replace with your logo or image */}
          <div className="footer-logo-placeholder"></div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/contact-us">Contact Us</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Admission Links</h4>
          <ul>
            <li>
              <a href="#">College Admission</a>
            </li>
            <li>
              <a href="/academics">College Academic Offer</a>
            </li>
            <li>
              <a href="#">College Admission Portal</a>
            </li>
            <li>
              <a href="#">Student Portal</a>
            </li>
          </ul>
        </div>
        <div className="footer-col footer-contact">
          <h4>Elden College of Goon Lord</h4>
          <div>
            <div>
              <span role="img" aria-label="location">
                📍
              </span>{" "}
              Dasmarinas, Cavite
            </div>
            <div>
              <span role="img" aria-label="phone">
                📞
              </span>{" "}
              (63) 975 776 5433
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
