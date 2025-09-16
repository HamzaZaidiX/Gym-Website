import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Jessica Martinez',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      quote: 'Pulse has completely transformed my fitness journey. The trainers are incredibly knowledgeable and the equipment is top-notch. I\'ve never felt stronger or more confident!',
      achievement: 'Lost 25 lbs in 4 months'
    },
    {
      id: 2,
      name: 'Robert Chen',
      image: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      quote: 'The community at Pulse is amazing. Everyone is so supportive and motivating. I actually look forward to my workouts now, which I never thought would happen!',
      achievement: 'Built 15 lbs of muscle'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      image: 'https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      quote: 'From someone who was intimidated by gyms, Pulse made me feel welcome from day one. The variety of classes keeps things interesting and challenging.',
      achievement: 'Completed first marathon'
    },
    {
      id: 4,
      name: 'Thomas Wilson',
      image: 'https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      quote: 'The personal training at Pulse is exceptional. My trainer helped me recover from an injury and get back to peak performance. Couldn\'t be happier with the results!',
      achievement: 'Recovered from sports injury'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="text-orange-500">Members</span> Say
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real stories from real people who transformed their lives at Pulse
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial */}
          <div className="text-center">
            <div className="mb-8">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover ring-4 ring-orange-500"
              />
              
              <div className="flex justify-center mb-4">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>
              
              <blockquote className="text-xl md:text-2xl text-gray-300 mb-6 leading-relaxed italic max-w-3xl mx-auto">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>
              
              <div className="mb-4">
                <h4 className="text-xl font-bold text-white">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-orange-500 font-semibold">
                  {testimonials[currentTestimonial].achievement}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-orange-500 scale-125' : 'bg-white bg-opacity-30'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Thumbnail Navigation */}
          <div className="hidden md:flex justify-center space-x-4">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                onClick={() => setCurrentTestimonial(index)}
                className={`transition-all duration-300 ${
                  index === currentTestimonial ? 'scale-110' : 'opacity-60 hover:opacity-80'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-orange-500"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-orange-500 mb-2">98%</div>
            <div className="text-gray-300">Member Satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-orange-500 mb-2">2000+</div>
            <div className="text-gray-300">Success Stories</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-orange-500 mb-2">5 Years</div>
            <div className="text-gray-300">Average Member Stay</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;