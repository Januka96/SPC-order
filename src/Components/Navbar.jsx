import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          SPC Orders
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link to="/ViewDrug" className="hover:text-yellow-300 transition">Drugs</Link>
          <Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link>
        </div>

        {/* Login Button */}
        <div className="hidden md:block">
          <Link to="/login">
            <button className="bg-yellow-400 text-blue-900 font-semibold px-4 py-2 rounded-md hover:bg-yellow-500 transition">
              Login
            </button>
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 bg-blue-500 space-y-3">
          <Link to="/" className="block hover:text-yellow-300" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" className="block hover:text-yellow-300" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/ViewDrug" className="block hover:text-yellow-300" onClick={() => setMenuOpen(false)}>Drugs</Link>
          <Link to="/contact" className="block hover:text-yellow-300" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/login" className="block">
            <button className="w-full bg-yellow-400 text-blue-900 font-semibold px-4 py-2 rounded-md hover:bg-yellow-500 transition mt-2">
              Login
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
