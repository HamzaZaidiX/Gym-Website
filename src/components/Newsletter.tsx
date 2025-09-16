import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Handle newsletter subscription here
      console.log('Newsletter subscription:', email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section className="py-20 bg-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Mail className="h-16 w-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for fitness tips, workout routines, nutrition advice, and exclusive member offers
          </p>

          <div className="max-w-md mx-auto">
            {isSubscribed ? (
              <div className="bg-white bg-opacity-20 text-white py-4 px-6 rounded-lg">
                <p className="font-semibold">Thank you for subscribing!</p>
                <p className="text-sm text-orange-100">Check your email for confirmation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-6 py-4 rounded-l-lg border-0 focus:ring-2 focus:ring-orange-300 focus:outline-none text-gray-900"
                />
                <button
                  type="submit"
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-r-lg transition-colors flex items-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <p className="text-orange-100 text-sm mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;