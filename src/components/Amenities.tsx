import React from 'react';
import { Dumbbell, User, Coffee, Shield } from 'lucide-react';

const Amenities = () => {
  const amenities = [
    {
      icon: <Dumbbell className="w-12 h-12 hover:animate-bounce" />,
      title: 'State-of-the-Art Equipment',
      description: 'Premium fitness equipment from leading brands for optimal workout experience',
      color: 'bg-blue-500'
    },
    {
      icon: <Shield className="w-12 h-12 hover:animate-bounce" />,
      title: 'Personal Lockers & Showers',
      description: 'Secure lockers and pristine shower facilities for your convenience',
      color: 'bg-green-500'
    },
    {
      icon: <User className="w-12 h-12 hover:animate-bounce" />,
      title: 'Personal Training Services',
      description: 'One-on-one coaching with certified trainers tailored to your goals',
      color: 'bg-orange-500'
    },
    {
      icon: <Coffee className="w-12 h-12 hover:animate-bounce" />,
      title: 'Nutrition & Health Care',
      description: 'Care about your health by giving you the best nutrition diets you fulfill all your needs',
      color: 'bg-purple-500'
    }
  ];

  return (
    <section id="amenities" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Our <span className="text-orange-500">Amenities</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 bg-orange-500"></div>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Everything you need for the perfect workout experience
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="relative p-8 transition-all duration-300 transform bg-white border border-gray-100 shadow-lg group rounded-xl hover:shadow-2xl hover:-translate-y-2"
            >
              <div className={`${amenity.color} text-white rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto transition-transform group-hover:scale-110`}>
                {amenity.icon}
              </div>
              <h3 className="mb-4 text-xl font-bold text-center text-gray-900">
                {amenity.title}
              </h3>
              <p className="leading-relaxed text-center text-gray-600">
                {amenity.description}
              </p>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 transition-opacity duration-300 bg-orange-500 opacity-0 group-hover:opacity-5 rounded-xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;