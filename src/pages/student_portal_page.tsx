import React, { useState } from 'react';
import "../styles/native-css/student-portal.css";

const StudentPortalPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your login logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return ( 
    <div className="portal-container">
      <div className="portal-overlay">
        <div className="login-box">
         
          <div className="logo-container">
            <img 
              src="../src/images/Logo.png" 
              alt="School Logo" 
              className="school-logo"
            />
          </div>
          
          <h2 className='text-blue-800'>Login to your Account</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Student ID"
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
            </div>
            
            <button type="submit" className="login-btn">
              Login
            </button>
            
            <div className="forgot-password">
              <a href="/forgot-password">Forgot password?</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentPortalPage;