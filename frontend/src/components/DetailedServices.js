import React from 'react';
import './DetailedServices.css'; // We will create this file next

function DetailedServices() {
  return (
    <section className="detailed-services-section">
      <h2>Services for Every Pet at PetConnect</h2>
      <div className="container">
        <div className="services-list">
          <div className="service-item">
            <h3>Pet Grooming Service</h3>
            <p>Book In-Home Grooming Session</p>
            <a href="#">Find out more about Pet Grooming </a>
          </div>
          <div className="service-item">
            <h3>Cat Boarding & Dog Boarding Service</h3>
            <p>Book Pet Boarding & Pet Sitting Service</p>
            <a href="#">Find out more about Pet Boarding </a>
          </div>
        </div>
        <div className="review-box">
          <div className="review-badge">
            <span className="shield-icon">🛡️</span>
            <p><strong>98.7% of reviews are 5 star</strong></p>
          </div>
          <ul>
            <li>✔️ All service providers at ThePetNest undergo a basic background check.</li>
            <li>✔️ All service providers offer a comprehensive profile including.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default DetailedServices;