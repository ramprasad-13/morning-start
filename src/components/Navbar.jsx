import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed w-full bg-navy text-white z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-gold to-orange flex items-center justify-center">
              <i className="fas fa-sun text-white text-xl"></i>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl leading-none">Morning Star Center</span>
              <span className="text-[0.65rem] uppercase tracking-widest text-gold opacity-80 mt-1">Center for Social Progress</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-semibold hover:text-gold transition ${isActive('/') ? 'text-gold' : ''}`}>Home</Link>
            
            <div className="relative group cursor-pointer">
              <Link to="/about-us" className={`font-semibold flex items-center gap-1 hover:text-gold transition ${isActive('/about-us') ? 'text-gold' : ''}`}>
                About Us <i className="fas fa-chevron-down text-xs"></i>
              </Link>
            </div>

            <div className="relative group cursor-pointer">
              <span className="font-semibold flex items-center gap-1 hover:text-gold transition">
                Our Programs <i className="fas fa-chevron-down text-xs"></i>
              </span>
            </div>

            <Link to="/child-sponsorship" className={`font-semibold hover:text-gold transition ${isActive('/child-sponsorship') ? 'text-gold' : ''}`}>Sponsorship</Link>

            <button className="bg-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-bold transition flex items-center gap-2">
              <i className="fas fa-heart"></i> Give Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gold focus:outline-none">
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-navy border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-800" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about-us" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-800" onClick={() => setIsOpen(false)}>About Us</Link>
            <Link to="/child-sponsorship" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-800" onClick={() => setIsOpen(false)}>Child Sponsorship</Link>
            <button className="w-full text-left bg-orange text-white px-3 py-3 mt-4 rounded-md font-bold flex items-center gap-2">
              <i className="fas fa-heart"></i> Give Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;