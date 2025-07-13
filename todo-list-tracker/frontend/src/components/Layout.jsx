import React from 'react';

const Layout = (props) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
            <header className="bg-gradient-fun text-white p-6 shadow-lg flex flex-col items-center">
                <h1 className="text-4xl font-extrabold tracking-tight mb-2 animate-bounce-in">🎒 Study Buddy Tasks</h1>
                <p className="text-lg font-light">Organize, conquer, and celebrate your wins! 🚀</p>
            </header>
            <main className="flex-grow p-4 max-w-2xl mx-auto w-full">
                {props.children}
            </main>
            <footer className="bg-gray-800 text-pink-300 p-4 text-center text-sm">
                <p>Made for students & learners. Stay awesome! 🌟</p>
            </footer>
        </div>
    );
};

export default Layout;