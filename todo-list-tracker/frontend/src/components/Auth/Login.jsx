import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { loginUser } from '../../utils/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await loginUser({ email, password });
            localStorage.setItem('token', response.token);
            history.push('/dashboard');
        } catch (err) {
            // Show backend error message if available
            setError(err.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md animate-fade-in">
                <h2 className="text-3xl font-bold mb-6 text-pink-400 text-center">Login</h2>
                {error && <div className="mb-4 text-red-400">{error}</div>}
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
                    Login
                </button>
                <div className="mt-4 text-center text-pink-200">
                    New here? <a href="/register" className="underline hover:text-pink-400">Sign up</a>
                </div>
            </form>
        </div>
    );
};

export default Login;