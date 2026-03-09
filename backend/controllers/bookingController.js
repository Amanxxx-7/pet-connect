const Booking = require('../models/bookingModel');

const createBooking = async (req, res) => {
    const { service, city, date } = req.body;
    try {
        const booking = await Booking.create({
            service,
            city,
            date,
            user: req.user.id
        });
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { createBooking, getMyBookings };