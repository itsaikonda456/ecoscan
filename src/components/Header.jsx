import React, { useState } from "react";
import { Menu, X, Recycle } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleRecyclingCentersClick = () => {
    setLoading(true);

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        // ✅ Google Maps redirect (WORKING)
        const mapsUrl = `https://www.google.com/maps/search/recycling+center/@${latitude},${longitude},14z`;

        window.open(mapsUrl, "_blank"); // open in new tab
        setLoading(false);
      },
      () => {
        alert("Location permission denied");
        setLoading(false);
      }
    );
  };

  return (
    <>
      <header className="w-full bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-green-600 p-2 rounded-lg">
                <Recycle className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                Eco<span className="text-green-600">Scan</span>
              </span>
            </Link>

            {/* Right */}
            <div className="flex items-center space-x-6">

              {/* Recycling Centers Button */}
              <button
                onClick={handleRecyclingCentersClick}
                className="hidden lg:flex items-center bg-green-50 rounded-full px-3 py-1.5 border border-green-200 hover:bg-green-100 transition"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                <span className="text-sm font-medium text-gray-700">
                  Recycling centers near you
                </span>
              </button>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center space-x-6">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/about" className="nav-link">About</Link>
                <Link to="/scan" className="nav-link">Scan Now</Link>
                <Link to="/contact" className="nav-link">Contact</Link>
              </nav>

              {/* Login */}
              <Link
                to="/login"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg text-sm"
              >
                Log in
              </Link>

              {/* Mobile Menu */}
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-gray-50 rounded-lg mt-2 p-3 space-y-2">

              {/* Mobile Recycling Button */}
              <button
                onClick={handleRecyclingCentersClick}
                className="w-full flex items-center bg-green-50 rounded-lg px-3 py-2 border border-green-200"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Recycling centers near you
              </button>

              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-gray-100">Home</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-gray-100">About</Link>
              <Link to="/scan" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-gray-100">Scan Now</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md hover:bg-gray-100">Contact</Link>
            </div>
          )}
        </div>
      </header>

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center text-white z-50">
          Detecting your location...
        </div>
      )}
    </>
  );
};

export default Header;
