const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    console.log('1. Register request received');
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }
    
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            console.log('Error: User already exists');
            return res.status(400).json({ message: 'User already exists' });
        }
        console.log('2. User does not exist, proceeding...');

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        console.log('3. Password hashed.');

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });
        console.log('4. User created in DB.');

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('SERVER ERROR:', error); // This will show the exact error
        res.status(500).json({ message: 'Server error' });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('SERVER ERROR:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

const generateToken = (id) => {
    console.log('5. Generating token...');
    // Add a check for JWT_SECRET
    if (!process.env.JWT_SECRET) {
        console.error('Error: JWT_SECRET is not defined in .env file');
        return null;
    }
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

module.exports = {
    registerUser,
    loginUser,
};