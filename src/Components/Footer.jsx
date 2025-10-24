import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Company Logo & Info */}
        <div>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">SPC Orders</h2>
          <p className="text-sm leading-relaxed">
            Efficient online system by State Pharmaceutical Corporation for managing drug supplies and pharmacy orders across the country.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-blue-600 transition">Home</a></li>
            <li><a href="/orders" className="hover:text-blue-600 transition">Orders</a></li>
            <li><a href="/orders/add" className="hover:text-blue-600 transition">Add Order</a></li>
            <li><a href="/order-items" className="hover:text-blue-600 transition">Order Items</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition">Help Center</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-600 transition">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-md font-semibold text-gray-900 mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><MapPin size={18} className="text-blue-600" /> <span>No. 75, Colombo, Sri Lanka</span></li>
            <li className="flex items-start gap-3"><Phone size={18} className="text-blue-600" /> <span>+94 11 234 5678</span></li>
            <li className="flex items-start gap-3"><Mail size={18} className="text-blue-600" /> <span>support@spc.lk</span></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-50 text-center py-4 text-xs text-gray-500">
        © {new Date().getFullYear()} State Pharmaceutical Corporation. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
