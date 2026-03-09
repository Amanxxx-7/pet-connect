const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const productRoutes = require('./routes/productRoutes'); // 1. Import product routes

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;

// API Routes
app.get('/api', (req, res) => {
    res.json({ message: 'Hello from the backend!' });
});
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/products', productRoutes); // 2. Use product routes

// Connect to MongoDB and start the server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully! ✅');
    // Start the server only after a successful DB connection
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:');
    console.error(error.message);
  });