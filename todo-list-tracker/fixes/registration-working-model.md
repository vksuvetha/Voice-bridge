# Corrected Working Model for User Registration

## Backend (Node.js / Express / Mongoose)

### User Model (backend/src/models/User.js)
```js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: false,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true // Normalize email
    },
    password: {
        type: String,
        required: true,
        minlength: 6 // Enforce minimum password length
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

### Auth Controller (backend/src/controllers/authController.js)
```js
const User = require('../models/User');
const jwt = require('../utils/jwt');

exports.register = async (req, res) => {
    const { username, email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    try {
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = new User({ username, email: email.toLowerCase(), password });
        await user.save();

        const token = jwt.generateToken(user);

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
```

### Backend Setup (backend/src/app.js)
- Ensure CORS allows frontend origin:
```js
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
```
- Ensure JSON body parser middleware is enabled:
```js
app.use(express.json());
```
- Register auth routes:
```js
app.use('/api/auth', authRoutes);
```

---

## Frontend (React)

### API Utility (frontend/src/utils/api.js)
```js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const registerUser = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
};
```

### Register Component (frontend/src/components/Auth/Register.jsx)
```jsx
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { registerUser } from '../../utils/api';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await registerUser({ username, email, password });
            localStorage.setItem('token', response.token);
            history.push('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md animate-fade-in">
                <h2 className="text-3xl font-bold mb-6 text-pink-400 text-center">Sign Up</h2>
                {error && <div className="mb-4 text-red-400">{error}</div>}
                <input
                    type="text"
                    placeholder="Username"
                    className="w-full p-3 rounded bg-gray-900 border border-pink-400 text-pink-100 mb-4"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 rounded bg-gray-900 border border-pink-400 text-pink-100 mb-4"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 rounded bg-gray-900 border border-pink-400 text-pink-100 mb-4"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button className="w-full bg-gradient-fun text-white py-3 rounded font-bold hover:scale-105 transition-all duration-200">
                    Sign Up
                </button>
                <div className="mt-4 text-center text-pink-200">
                    Already have an account? <a href="/login" className="underline hover:text-pink-400">Login</a>
                </div>
            </form>
        </div>
    );
};

export default Register;
```

---

## Testing Instructions

1. Start MongoDB server.
2. Start backend server (`npm start` or `node src/app.js`).
3. Start frontend server (`npm start`).
4. Open frontend in browser at `http://localhost:3000/register`.
5. Try registering a new user with valid email and password (min 6 chars).
6. Check for success and redirection to dashboard.
7. Try registering with duplicate email to see error message.
8. Check backend logs for any errors.

---

This working model addresses common issues:
- Email normalization and validation.
- Password minimum length validation.
- Proper error handling and messaging.
- Frontend error display.
- CORS and middleware setup.

If you follow this model, the "Registration failed" message should no longer appear unless there is a real error, which will be shown with a descriptive message.

Please apply these changes and test. Let me know if you encounter any issues.
