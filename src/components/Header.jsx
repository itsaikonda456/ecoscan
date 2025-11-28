import React, { useState } from 'react';
import { Menu, X, Recycle } from 'lucide-react';
import { Link } from 'react-router-dom'; // ✅ import Link

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - EcoScan Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-green-600 p-2 rounded-lg">
                <Recycle className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                Eco<span className="text-green-600">Scan</span>
              </span>
            </Link>
          </div>

          {/* Right side - Navigation, Recycling Centers, Login, and Mobile Menu */}
          <div className="flex items-center space-x-6">
            {/* Recycling centers indicator - desktop only */}
            <div className="hidden lg:flex items-center bg-green-50 rounded-full px-3 py-1.5 border border-green-200">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                Recycling centers near you
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors duration-200"
              >
                About
              </Link>
              <Link
                to="/scan"
                className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors duration-200"
              >
                Scan Now
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors duration-200"
              >
                Contact
              </Link>
            </nav>

            {/* Login button */}
            <button className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-lg text-sm transition-colors duration-200">
            <Link to="/Login">Log in</Link>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50 rounded-lg mt-2">
              {/* Mobile recycling centers indicator */}
              <div className="flex items-center bg-green-50 rounded-lg px-3 py-2 border border-green-200 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm font-medium text-gray-700">
                  Recycling centers near you
                </span>
              </div>
              
              <Link
                to="/"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/scan"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Scan Now
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;