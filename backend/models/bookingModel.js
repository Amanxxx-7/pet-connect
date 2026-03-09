const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    service: { type: String, required: true },
    city: { type: String, required: true },
    date: { type: Date, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Link to the user who booked
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;