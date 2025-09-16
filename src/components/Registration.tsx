import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Registration = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    trainingClass: 'All',
    trainingPlan: '1 Month Plan',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your interest in joining Pulse! We will contact you soon.');
    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      age: '',
      trainingClass: 'zumba',
      trainingPlan: 'basic',
      message: ''
    });
  };

  return (
    <section id="registration" className="py-20 bg-white">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Join <span className="text-orange-500">Pulse</span> Today
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 bg-orange-500"></div>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Ready to transform your life? Fill out the form below and let's get started on your fitness journey
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Registration Form */}
          <div className="p-8 bg-gray-50 rounded-xl">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">
              Start Your Journey
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block mb-2 text-sm font-medium text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="age" className="block mb-2 text-sm font-medium text-gray-700">
                  Age *
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  required
                  min="16"
                  max="100"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Enter your age"
                />
              </div>

              <div>
                <label htmlFor="trainingClass" className="block mb-2 text-sm font-medium text-gray-700">
                  Training Class *
                </label>
                <select
                  id="trainingClass"
                  name="trainingClass"
                  required
                  value={formData.trainingClass}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="zumba">Zumba</option>
                  <option value="weight-loss">Weight Loss</option>
                  <option value="body-building">Body Building</option>
                  <option value="cardio">Cardio</option>
                  <option value="all">All</option>
                </select>
              </div>

              <div>
                <label htmlFor="trainingPlan" className="block mb-2 text-sm font-medium text-gray-700">
                  Training Plan *
                </label>
                <select
                  id="trainingPlan"
                  name="trainingPlan"
                  required
                  value={formData.trainingPlan}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                >
                  <option value="1 Month plan">1 Month plan</option>
                  <option value="3 Months Plan">3 Months Plan</option>
                  <option value="6 Months Plan">6 Months Plan</option>
                  <option value="1 Year Plan">1 Year Plan</option>
                </select>
              </div>
                
              <div>
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-700">
                  Fitness Goals (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 transition-colors border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Tell us about your fitness goals and what you hope to achieve..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 font-bold text-white transition-colors transform bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600 hover:scale-105"
              >
                Join Pulse Today
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="p-8 bg-gray-50 rounded-xl">
              <h3 className="mb-6 text-2xl font-bold text-gray-900">
                Visit Our Gym
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="flex-shrink-0 w-6 h-6 mr-4 text-orange-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">123 Fitness Street, Wellness District, NY 10001</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Phone className="flex-shrink-0 w-6 h-6 mr-4 text-orange-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">(555) 123-PULSE</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Mail className="flex-shrink-0 w-6 h-6 mr-4 text-orange-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">info@pulsegym.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <Clock className="flex-shrink-0 w-6 h-6 mr-4 text-orange-500" />
                  <div>
                    <p className="font-semibold text-gray-900">Hours</p>
                    <p className="text-gray-600">24/7 Access for Members</p>
                    <p className="text-sm text-gray-600">Staff: Mon-Fri 6AM-10PM, Weekends 8AM-8PM</p>
                  </div>
                </div>
              </div>

              <a
                href="#google-maps"
                className="inline-block px-6 py-2 mt-6 font-semibold text-white transition-colors bg-orange-500 rounded-lg hover:bg-orange-600"
              >
                Get Directions
              </a>
            </div>

            {/* Embedded Map */}
            <div id='google-maps' className="overflow-hidden shadow-lg rounded-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841213939177!2d-73.98731368459391!3d40.75837697932797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pulse Gym Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
