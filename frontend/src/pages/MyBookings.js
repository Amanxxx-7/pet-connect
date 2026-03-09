import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './MyBookings.css'; // We'll create this

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchBookings = async () => {
            if (user) {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const { data } = await axios.get('/api/bookings', config);
                setBookings(data);
            }
        };
        fetchBookings();
    }, [user]);

    return (
        <>
            <Header />
            <div className="bookings-container">
                <h2>My Bookings</h2>
                {bookings.length === 0 ? (
                    <p>You have no bookings.</p>
                ) : (
                    <div className="bookings-list">
                        {bookings.map((booking) => (
                            <div key={booking._id} className="booking-card">
                                <h3>{booking.service}</h3>
                                <p><strong>City:</strong> {booking.city}</p>
                                <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
                                <p><strong>Status:</strong> <span className="status">Confirmed</span></p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
}
export default MyBookings;