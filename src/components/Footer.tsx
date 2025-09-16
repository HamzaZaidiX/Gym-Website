import { Dumbbell, Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Programs', id: 'amenities' },
    { label: 'Trainers', id: 'trainers' },
    { label: 'Timetable', id: 'timetable' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Contact', id: 'registration' }
  ];

  return (
    <footer className="pt-16 pb-8 text-white bg-gray-900">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 mb-12 md:grid-cols-3">
          {/* Company Info */}
          <div>
            <div className="flex flex-row items-center mb-6 text-center whitespace-nowrap">
              <a href="/" className='flex items-center text-center cursor-pointer whitespace-nowrap'><Dumbbell className="w-8 h-8 mr-3 text-orange-500 hover:animate-spin" />
              <span className="text-4xl font-bold text-white transition-colors hover:text-orange-500 fontFamily-salvation">Pulse</span></a>
            </div>
            <p className="mb-6 leading-relaxed text-gray-300">
              Transform your body, transform your life. At Pulse, we're committed to helping you achieve 
              your fitness goals with state-of-the-art equipment, expert training, and a supportive community.
            </p>
            <div className="flex space-x-4">
              <a
                
                className="p-3 transition-colors bg-gray-800 rounded-full hover:bg-orange-500"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 hover:animate-spin" />
              </a>
              <a
                
                className="p-3 transition-colors bg-gray-800 rounded-full hover:bg-orange-500"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 hover:animate-spin" />
              </a>
              <a
                
                className="p-3 transition-colors bg-gray-800 rounded-full hover:bg-orange-500"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 hover:animate-spin" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-6 text-xl font-bold">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <MapPin className="flex-shrink-0 w-5 h-5 mr-3 text-orange-500" />
                <div>
                  <p className="text-gray-300">123 Fitness Street</p>
                  <p className="text-gray-300">Wellness District, NY 10001</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="flex-shrink-0 w-5 h-5 mr-3 text-orange-500" />
                <p className="text-gray-300">(555) 123-PULSE</p>
              </div>
              <div className="flex items-center">
                <Mail className="flex-shrink-0 w-5 h-5 mr-3 text-orange-500" />
                <p className="text-gray-300 transition-colors cursor-pointer hover:text-orange-500">info@pulsegym.com</p>
              </div>
            </div>
            <a
              href="#google-maps"
              className="inline-block mt-4 font-semibold text-orange-500 transition-colors hover:text-orange-400"
            >
              Get Directions →
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xl font-bold">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-gray-300 transition-colors hover:text-orange-500"
                >
                  {link.label}
                </button>
              ))}
            </div>
            
            <div className="mt-8">
              <h4 className="mb-3 text-lg font-semibold">Operating Hours</h4>
              <div className="space-y-1 text-sm text-gray-300">
                <p>Monday - Friday: 6:00 AM - 10:00 PM</p>
                <p>Saturday - Sunday: 8:00 AM - 8:00 PM</p>
                <p className="font-semibold text-orange-500">24/7 Member Access</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="mb-4 text-sm text-gray-400 md:mb-0">
              © 2025 Pulse Fitness. All rights reserved. Built with passion by <a href="https://hamza-zaidi-portfolio-jade.vercel.app/" className="font-semibold transition-colors text-primary hover:underline hover:text-orange-500 underline-offset-4 decoration-wavy hover:decoration-primary">Hamza Zaidi</a>.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 transition-colors hover:text-orange-500">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-orange-500">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-orange-500">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;