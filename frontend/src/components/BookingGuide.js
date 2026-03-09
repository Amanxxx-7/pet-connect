import React from 'react';
import './BookingGuide.css'; // We will create this file next

function BookingGuide() {
  return (
    <section className="booking-guide-section">
      <h2>How to book a service with PetConnect?</h2>
      <p className="subtitle">Charges may vary based on Pet and City.</p>
      <div className="container">
        <div className="guide-step">
          <div className="step-icon">Q</div>
          <h3>Select a Service</h3>
          <p>Visit ThePetNest's website or app and browse through the various services offered such as cat and dog grooming, cat and dog boarding, dog walking, veterinary care, dog training, dog insurance, pet re-home or adoption. Choose the service that best fits the needs of your pet.</p>
        </div>
        <div className="guide-step">
          <div className="step-icon">☰</div>
          <h3>Book an appointment</h3>
          <p>Once you've selected a service, choose a convenient date and time for the appointment. Fill in any required information about your pet that can help in providing the best care possible. Confirm the booking by making an online payment or selecting to pay in person if available.</p>
        </div>
        <div className="guide-step">
          <div className="step-icon">😊</div>
          <h3>Enjoy & Relax</h3>
          <p>After booking the appointment, you just need to prepare your pet for the service. On the appointed day, wait for the mobile service to arrive at your home. Then, simply relax knowing your pet is in good hands and enjoy the peace of mind that comes with professional care.</p>
        </div>
      </div>
    </section>
  );
}

export default BookingGuide;