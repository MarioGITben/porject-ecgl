import React, { useState, useEffect} from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "../styles/native-css/contact-us.css";
const Contact_page = () => {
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
      <Navbar></Navbar>
      <div className="spacer"></div>
      <div className="contact-section">
        <div className="parallax-bg-contact" style={parallaxStyle}></div>
          <div className="contact-content">
            <div className="left-box">
              <div className="head-title">
                <h1>You have questions?</h1>
                <br />
                <h1>We got answers. Contact us now.</h1>
              </div>
            </div>
            <div className="right-box">
              <div className="contact-card mt-10">
                <h2>Tell Us What You Need</h2>
                <p>
                  We are ready to assist you of anything. Feel free to message.
                </p>
                <form>
                  <div className="form-row">
                    <input type="text" placeholder="First Name" required />
                    <input type="text" placeholder="Last Name" required />
                  </div>
                  <input type="email" placeholder="Email Address" required />
                  <input type="tel" placeholder="Phone Number" />
                  <textarea placeholder="Message" rows={4} required />
                  <button type="submit">Submit</button>
                </form>
              </div>
            </div>
          </div>
        
      </div>
      <Footer></Footer>
    </>
  );
};

export default Contact_page;
