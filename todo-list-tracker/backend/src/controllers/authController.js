const User = require('../models/User');
const jwt = require('../utils/jwt');

// Register a new user
exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    // Validate input
    if (!email || !password) {
        console.error('Validation error: Email and password are required');
        return res.status(400).json({ message: 'Email and password are required' });
    }

    if (typeof password !== 'string' || password.length < 6) {
        console.error('Validation error: Password must be at least 6 characters');
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    if (typeof email !== 'string' || !email.includes('@')) {
        console.error('Validation error: Invalid email format');
        return res.status(400).json({ message: 'Invalid email format' });
    }

    try {
        // Check for duplicate email
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            console.error('Registration error: User already exists');
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = new User({ username, email: email.toLowerCase(), password });
        await user.save();

        const token = jwt.generateToken(user);

        // Return user info (excluding password) with token
        const userData = {
            _id: user._id,
            username: user.username,
            email: user.email,
        };

        res.status(201).json({ token, user: userData });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: error.message || 'Server error' });
    }
};

// Login a user
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.generateToken(user);

        // Also return user info on login
        const userData = {
            _id: user._id,
            email: user.email,
        };

        res.status(200).json({ token, user: userData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
