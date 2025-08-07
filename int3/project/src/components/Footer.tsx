import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <MapPin className="h-8 w-8 text-blue-400" />
              <span className="ml-2 text-xl font-bold">WanderLux</span>
            </div>
            <p className="text-gray-400 mb-6">
              Creating unforgettable travel experiences for over 15 years. 
              Your adventure awaits with our expert-guided tours.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Youtube className="h-6 w-6 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#tours" className="hover:text-white transition-colors">Tours</a></li>
              <li><a href="#destinations" className="hover:text-white transition-colors">Destinations</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Tour Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/tours/adventure" className="hover:text-white transition-colors">Adventure Tours</Link></li>
              <li><Link to="/tours/cultural" className="hover:text-white transition-colors">Cultural Experiences</Link></li>
              <li><Link to="/tours/wildlife" className="hover:text-white transition-colors">Wildlife Safaris</Link></li>
              <li><Link to="/tours/luxury" className="hover:text-white transition-colors">Luxury Travel</Link></li>
              <li><Link to="/tours/family" className="hover:text-white transition-colors">Family Trips</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>info@wanderlux.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-1" />
                <span>123 Adventure Avenue<br />New York, NY 10001</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 WanderLux Tours. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;