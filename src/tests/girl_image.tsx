import React from "react";
import girlImage from "../images/school_girl-removebg-preview.png"; // Update with your image path

const girl_image = () => (
  <div
    style={{
      width: "300px",      // Set desired width
      height: "100px",     // Set desired height
      overflow: "hidden",  // Hide overflow
      position: "relative",
      zIndex: 1, // Ensure it appears above other content
    }}
  >
    <img
      src={girlImage}
      alt="Girl"
      style={{
        position: "absolute",
        left: "-50px",     // Adjust to focus on the girl
        top: "0",
        width: "400px",    // Adjust to zoom/crop
        height: "auto"
      }}
    />
  </div>
);

export default girl_image;