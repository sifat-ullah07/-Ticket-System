import React from 'react';

const Navbar = () => {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
            <div className="text-xl font-bold">cs — Ticket System</div>
            <div className="flex items-center space-x-4">
                <a href="#" className="hover:underline">
                    Home
                </a>
                <a href="#" className="hover:underline">
                    FAQ
                </a>
                <a href="#" className="hover:underline">
                    Changelog
                </a>
                <a href="#" className="hover:underline">
                    Blog
                </a>
                <a href="#" className="hover:underline">
                    Download
                </a>
                <a href="#" className="hover:underline">
                    Contact
                </a>
                <button className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700">
                    + New Ticket
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
