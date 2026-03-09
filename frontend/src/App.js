import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import BookingForm from './components/BookingForm';
import Services from './components/Services';
import DetailedServices from './components/DetailedServices';
import BookingGuide from './components/BookingGuide';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [backendMessage, setBackendMessage] = useState('');

  useEffect(() => {
    axios.get('/api')
      .then(response => {
        setBackendMessage(response.data.message);
      })
      .catch(error => {
        console.error('Error connecting to the backend:', error);
        setBackendMessage('Could not connect to the backend.');
      });
  }, []);

  return (
    <div className="App">
      <Header />
      <main>
        <section className="hero-section">
            <div className="hero-content">
                <h1>Your Trusted Pet Care Partner</h1>
                <p>Book Pet Care Service At Home With ThePetNest</p>
                
                {/* The status message paragraph has been removed from here */}
            </div>
        </section>
        <BookingForm />
        <Services />
        <DetailedServices />
        <BookingGuide />
      </main>
      <Footer />
    </div>
  );
}

export default App;