import React from 'react';
import { FaTwitter, FaLinkedin, FaFacebook, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-black text-gray-400 py-12 mt-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-8">
                <div>
                    <h4 className="font-semibold text-white mb-3">cs — Ticket System</h4>
                    <p className="text-xs leading-relaxed">
                        Lorem ipsum is simply dummy text of the printing and typesetting
                        industry. Lorem has been the industry's standard dummy text since the
                        1500s, when an unknown printer took a galley of type and scrambled it to
                        make a type specimen book.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-3">Company</h4>
                    <ul className="text-xs space-y-1">
                        <li>About Us</li>
                        <li>Our Mission</li>
                        <li>Contact Sales</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-3">Services</h4>
                    <ul className="text-xs space-y-1">
                        <li>Products & Services</li>
                        <li>Customer Stories</li>
                        <li>Download Apps</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-3">Information</h4>
                    <ul className="text-xs space-y-1">
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Join Us</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold text-white mb-3">Social Links</h4>
                    <ul className="text-xs space-y-2">
                        <li className="flex items-center space-x-2">
                            <FaTwitter /> <span>@cs — Ticket System</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <FaLinkedin /> <span>@cs — Ticket System</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <FaFacebook /> <span>@cs — Ticket System</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <FaEnvelope /> <span>support@cst.com</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-xs text-gray-600 mt-8 border-t border-gray-700 pt-6">
                &copy; {new Date().getFullYear()} cs — Ticket System. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
