import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      type: 'image',
      media: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Push Your Limits with Pulse',
      subtitle: 'Transform your body, transform your life'
    },
    {
      type: 'image',
      media: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'State-of-the-Art Equipment',
      subtitle: 'Train with the best technology'
    },
    {
        type: 'video',
        media: 'https://www.youtube.com/embed/ixmxOlcrlUc',
        title: 'Join Our Community',
        subtitle: 'Motivation through unity'
    },
    {
      type: 'image',
      media: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Expert Personal Training',
      subtitle: 'Achieve your fitness goals faster'
    },
    {
      type: 'image',
      media: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Transform your Body',
      subtitle: 'Take care of your Diet'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const scrollToRegistration = () => {
    const element = document.getElementById('registration');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {/* Carousel */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {slide.type === 'image' ? (
              <img
                src={slide.media}
                alt={slide.title}
                className="object-cover w-full h-full"
              />
            ) : (
              <iframe
                src={`${slide.media}?autoplay=1&mute=1&loop=1&playlist=${slide.media.split('/').pop()}`}
                title={slide.title}
                className="w-full h-full"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            )}
            <div className="absolute inset-0 bg-black bg-opacity-40" />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <div className="items-center justify-center px-4 text-center text-white animate-fade-in">
          <h1 className="items-center justify-center mb-4 text-5xl font-bold leading-tight text-center md:text-7xl">
            {slides[currentSlide].title}
          </h1>
          <p className="items-center justify-center max-w-2xl mb-8 text-xl text-center md:text-2xl">
            {slides[currentSlide].subtitle}
          </p>
          <button
            onClick={scrollToRegistration}
            className="px-8 py-4 text-lg font-bold text-white transition-all duration-300 transform bg-orange-500 rounded-full shadow-lg hover:bg-orange-600 hover:scale-105"
          >
            Register Now
          </button>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute flex space-x-2 transform -translate-x-1/2 bottom-8 left-1/2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-orange-500 scale-125' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute text-white transition-colors transform -translate-y-1/2 left-4 top-1/2 hover:text-orange-500"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute text-white transition-colors transform -translate-y-1/2 right-4 top-1/2 hover:text-orange-500"
      >
        <ChevronRight className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
