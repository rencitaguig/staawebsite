import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

// Path corrected based on your folder structure:
import schoolLogo from '../assets/school_logo.jpg'; 

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-staa-dark-green text-white shadow-lg z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
              <img
                src={schoolLogo} 
                alt="St. Teresa of Avila Academy Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span>St. Teresa of Avila Academy</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="font-bold hover:text-gray-200 transition">Home</Link>
            <Link to="/about" className="font-bold hover:text-gray-200 transition">About</Link>
            <Link to="/academics" className="font-bold hover:text-gray-200 transition">Academics</Link>
            <Link to="/faculty" className="font-bold hover:text-gray-200 transition">Faculty</Link>
            <Link to="/admissions" className="font-bold hover:text-gray-200 transition">Admissions</Link>
            <Link to="/contact" className="font-bold hover:text-gray-200 transition">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block py-2 font-bold hover:text-gray-200 transition">Home</Link>
            <Link to="/about" className="block py-2 font-bold hover:text-gray-200 transition">About</Link>
            <Link to="/academics" className="block py-2 font-bold hover:text-gray-200 transition">Academics</Link>
            <Link to="/faculty" className="block py-2 font-bold hover:text-gray-200 transition">Faculty</Link>
            <Link to="/admissions" className="block py-2 font-bold hover:text-gray-200 transition">Admissions</Link>
            <Link to="/contact" className="block py-2 font-bold hover:text-gray-200 transition">Contact</Link>
          </div>
        )}
      </div>
    </nav>
  );
}