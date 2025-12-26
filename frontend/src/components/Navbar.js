import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaInfoCircle,
  FaTachometerAlt,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaEnvelope,
  FaMicrophone
} from 'react-icons/fa';

const Navbar = ({ onLogout, showAbout = true, showLogout = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout();
      navigate('/');
    }
  };

  const linkClass = (path) =>
    `flex items-center font-medium transition ${
      location.pathname === path
        ? 'text-sky-600'
        : 'text-slate-600 hover:text-sky-600'
    }`;

  return (
    <nav className="bg-white/80 backdrop-blur border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link to="/main" className="flex items-center gap-2">
            <FaMicrophone className="text-2xl text-sky-500" />
            <span className="text-xl font-semibold text-slate-700 tracking-wide">
              VoiceAssist
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/main" className={linkClass('/main')}>
              <FaHome className="mr-2" /> Main
            </Link>

            <Link to="/dashboard" className={linkClass('/dashboard')}>
              <FaTachometerAlt className="mr-2" /> Dashboard
            </Link>

            <Link to="/about" className={linkClass('/about')}>
              <FaInfoCircle className="mr-2" /> About
            </Link>

            <Link to="/contact" className={linkClass('/contact')}>
              <FaEnvelope className="mr-2" /> Contact
            </Link>

            {showLogout && (
              <button
                onClick={handleLogout}
                className="flex items-center bg-sky-100 text-sky-700 px-4 py-2 rounded-lg hover:bg-sky-200 transition"
              >
                <FaSignOutAlt className="mr-2" /> Logout
              </button>
            )}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-600 hover:text-sky-600 text-2xl"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 pb-4 border-t border-slate-200">
            <div className="flex flex-col space-y-3 pt-4">
              <Link
                to="/main"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center text-slate-600 hover:text-sky-600"
              >
                <FaHome className="mr-2" /> Main
              </Link>

              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center text-slate-600 hover:text-sky-600"
              >
                <FaTachometerAlt className="mr-2" /> Dashboard
              </Link>

              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center text-slate-600 hover:text-sky-600"
              >
                <FaInfoCircle className="mr-2" /> About
              </Link>

              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center text-slate-600 hover:text-sky-600"
              >
                <FaEnvelope className="mr-2" /> Contact
              </Link>

              {showLogout && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center text-sky-700 hover:text-sky-800"
                >
                  <FaSignOutAlt className="mr-2" /> Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
