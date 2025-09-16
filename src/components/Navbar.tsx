import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Programs', id: 'amenities' },
    { label: 'Trainers', id: 'trainers' },
    { label: 'Timetable', id: 'timetable' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'registration' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="px-4 mx-auto text-center cursor-default select-none max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 text-center">
          <div
            className="flex items-center text-center cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <a href="/" className='flex items-center text-center cursor-pointer whitespace-nowrap'><Dumbbell className={`h-8 w-8 mr-2 hover:animate-spin transition-colors ${isScrolled ? 'text-orange-500' : 'text-white'}`} />
            <span
              className={`text-4xl font-bold hover:text-orange-500 transition-colors fontFamily-salvation ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Pulse
            </span></a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden space-x-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-medium transition-colors hover:text-orange-500 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${isScrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="py-2 mt-2 bg-white rounded-lg shadow-lg md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full px-4 py-2 text-left text-gray-700 hover:bg-orange-50 hover:text-orange-500"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;