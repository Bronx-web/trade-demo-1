
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MASONRY_ASSETS, getAssetUrl } from '../constants/images';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // "We're Hiring" jumps to the Join Our Crew section on Home (HashRouter, so no #anchor URLs)
  const goToHiring = () => {
    setIsOpen(false);
    const scroll = () => document.getElementById('join-crew')?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname === '/') scroll();
    else {
      navigate('/');
      setTimeout(scroll, 150);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Quote & Booking', path: '/booking' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img
                src={getAssetUrl(MASONRY_ASSETS.branding.logo)}
                alt="Top Notch Brick and Block"
                className="h-16 w-auto"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors duration-200 ${
                  isActive(link.path) 
                    ? 'text-[#F88913] border-b-2 border-[#F88913]' 
                    : 'text-gray-600 hover:text-[#F88913]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={goToHiring}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#F88913] px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-[#F88913] hover:bg-[#F88913] hover:text-white transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#F88913] animate-pulse" /> We're Hiring
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={goToHiring}
              className="rounded-full border-2 border-[#F88913] px-3 py-1 text-xs font-bold uppercase text-[#F88913]"
            >
              Hiring
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path) 
                    ? 'text-[#F88913] bg-orange-50' 
                    : 'text-gray-600 hover:text-[#F88913] hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={goToHiring}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-bold text-[#F88913] hover:bg-orange-50"
            >
              We're Hiring: Join Our Crew
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
