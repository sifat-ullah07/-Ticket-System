import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 mt-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                    <h4 className="font-semibold text-white mb-2">cs — Ticket System</h4>
                    <p className="text-sm">
                        Lorem ipsum is simply dummy text of the printing and typesetting
                        industry.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-2">Company</h4>
                    <ul className="text-sm space-y-1">
                        <li>About Us</li>
                        <li>Our Mission</li>
                        <li>Contact Sales</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-2">Services</h4>
                    <ul className="text-sm space-y-1">
                        <li>Products & Services</li>
                        <li>Customer Stories</li>
                        <li>Download Apps</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-2">Information</h4>
                    <ul className="text-sm space-y-1">
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Join Us</li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-xs text-gray-500 mt-6">
                &copy; {new Date().getFullYear()} cs — Ticket System. All rights reserved.
            </div>
            export default Footer;
