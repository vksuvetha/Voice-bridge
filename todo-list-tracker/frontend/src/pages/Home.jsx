import React from 'react';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold text-center mb-4">Welcome to the To-Do List Tracker</h1>
            <p className="text-lg text-center mb-8">Manage your tasks efficiently and stay organized.</p>
            <a href="/dashboard" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                Go to Dashboard
            </a>
        </div>
    );
};

export default Home;