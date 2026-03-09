import React from 'react';
import './Services.css'; // We'll create this file next

function Services() {
  return (
    <section className="services-section">
      <div className="container">
        <div className="service-card">
          <img src="https://thepetnest.com/assets/images/pet-grooming.png" alt="Pet Grooming" />
          <h3>Pet Grooming</h3>
          <p>Book In-Home Cat and Dog Grooming Service</p>
        </div>
        <div className="service-card">
          <img src="https://thepetnest.com/assets/images/pet-boarding.png" alt="Pet Boarding" />
          <h3>Pet Boarding</h3>
          <p>Book Cat and Dog Boarding Service</p>
        </div>
        <div className="service-card">
          <img src="https://thepetnest.com/assets/images/dog-walking.png" alt="Dog Walking" />
          <h3>Dog Walking</h3>
          <p>Book Personalised Dog Walkers Near You</p>
        </div>
      </div>
    </section>
  );
}

export default Services;