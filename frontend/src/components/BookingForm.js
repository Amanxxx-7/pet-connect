import React, { useState, useContext } from 'react'; // Import useContext
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; // Import AuthContext
import './BookingForm.css';

function BookingForm() {
  const [city, setCity] = useState('');
  const [date, setDate] = useState('');
  const [activeService, setActiveService] = useState('Vet on Call');
  const { user } = useContext(AuthContext); // Get user from context

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert('You must be logged in to make a booking.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`, // Add the user's token
        },
      };

      await axios.post('/api/bookings', { service: activeService, city, date }, config);
      alert('Booking successful!');
      setCity('');
      setDate('');
    } catch (error) {
      alert('Booking failed. Please try again.');
      console.error(error);
    }
  };

  // ... (keep the rest of the return(...) JSX code the same)
  return (
    <section className="booking-form-section">
      <div className="container">
        <div className="service-selection">
          <div className={`service-option ${activeService === 'Dog Training' ? 'active' : ''}`} onClick={() => setActiveService('Dog Training')}>
              <img src="https://thepetnest.com/assets/images/dog-training.png" alt="Dog Training"/>
              <p>Dog Training</p>
          </div>
          <div className={`service-option ${activeService === 'Vet on Call' ? 'active' : ''}`} onClick={() => setActiveService('Vet on Call')}>
              <img src="https://thepetnest.com/assets/images/vet-on-call.png" alt="Vet on Call"/>
              <p>Vet on Call</p>
          </div>
          <div className={`service-option ${activeService === 'Adopt a Pet' ? 'active' : ''}`} onClick={() => setActiveService('Adopt a Pet')}>
              <img src="https://thepetnest.com/assets/images/adopt-pet.png" alt="Adopt a Pet"/>
              <p>Adopt a Pet</p>
          </div>
        </div>
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your City</label>
            <input type="text" placeholder="Select City Here..." value={city} onChange={(e) => setCity(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Service date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>
          <button type="submit" className="btn-submit">Book a Service</button>
        </form>
      </div>
    </section>
  );
}
export default BookingForm;