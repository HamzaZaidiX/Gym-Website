import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Modern gym interior"
              className="rounded-lg shadow-xl w-full h-96 object-cover animate-slide-in-left"
            />
            <div className="absolute -bottom-6 -right-6 bg-orange-500 text-white p-6 rounded-lg shadow-lg">
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm">Years Experience</div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slide-in-right">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-orange-500">Pulse</span>
            </h2>
            <div className="w-20 h-1 bg-orange-500 mb-6"></div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Pulse, we believe fitness is more than just physical transformation—it's about building 
              mental strength, fostering community, and creating lasting lifestyle changes. Our state-of-the-art 
              facility combines cutting-edge equipment with expert guidance to help you achieve your goals.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded on the principles of inclusivity and excellence, we've created a space where beginners 
              feel welcomed and athletes are challenged. Our certified trainers are passionate about helping 
              you unlock your potential, whether you're starting your fitness journey or pushing to new heights.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-2">2000+</div>
                <div className="text-gray-600">Happy Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500 mb-2">15+</div>
                <div className="text-gray-600">Expert Trainers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;