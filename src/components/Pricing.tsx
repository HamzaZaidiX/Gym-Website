import React from 'react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: '1 Month Plan',
      price: '$49',
      period: '/month',
      features: [
        'Access to all gym equipment',
        'Locker room access',
        'Free Wi-Fi',
        'Basic fitness assessment'
      ],
      popular: false,
      color: 'border-gray-200'
    },
    {
      name: '3 Month Plan',
      price: '$129',
      period: '/3 months',
      features: [
        'Everything in 1 Month Plan',
        '2 personal training sessions',
        'Nutrition consultation',
        'Group fitness classes',
        'Priority booking'
      ],
      popular: true,
      color: 'border-orange-500'
    },
    {
      name: '6 Month Plan',
      price: '$239',
      period: '/6 months',
      features: [
        'Everything in 3 Month Plan',
        '6 personal training sessions',
        'Custom workout plan',
        'Progress tracking',
        'Guest pass (2/month)'
      ],
      popular: false,
      color: 'border-blue-500'
    },
    {
      name: '1 Year Plan',
      price: '$399',
      period: '/year',
      features: [
        'Everything in 6 Month Plan',
        'Unlimited personal training',
        'Premium locker',
        'Massage therapy discount',
        'VIP member events',
        'Bring a friend program'
      ],
      popular: false,
      color: 'border-green-500'
    }
  ];

  const scrollToRegistration = () => {
    const element = document.getElementById('registration');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-orange-500">Plan</span>
          </h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible membership plans designed to fit your lifestyle and budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-xl shadow-lg p-8 border-2 ${plan.color} hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                plan.popular ? 'scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Star className="h-4 w-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToRegistration}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-orange-500 hover:bg-orange-600 text-white'
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                }`}
              >
                Join Now
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            All plans include a 7-day money-back guarantee
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center text-gray-600">
              <Check className="h-5 w-5 text-green-500 mr-2" />
              No enrollment fees
            </div>
            <div className="flex items-center text-gray-600">
              <Check className="h-5 w-5 text-green-500 mr-2" />
              Cancel anytime
            </div>
            <div className="flex items-center text-gray-600">
              <Check className="h-5 w-5 text-green-500 mr-2" />
              Free trial available
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;