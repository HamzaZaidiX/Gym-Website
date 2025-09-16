import React from 'react';
import { Play } from 'lucide-react';

const VideoSection = () => {
  return (
    <section className="relative py-20 overflow-hidden text-white bg-gray-900">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Gym workout"
          className="object-cover w-full h-full opacity-20"
        />
      </div>
      
      <div className="relative px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
        <h2 className="mb-6 text-4xl font-bold md:text-5xl">
          Train with the <span className="text-orange-500">Best Gym</span>
        </h2>
        <p className="max-w-3xl mx-auto mb-8 text-xl italic text-gray-300">
          "The only bad workout is the one that didn't happen. Push yourself because no one else is going to do it for you."
        </p>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="relative overflow-hidden bg-black shadow-2xl rounded-xl">
            <div className="select-none aspect-w-16 aspect-h-9" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/ixmxOlcrlUc"
                title="Motivational Gym Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope;" 
                allowFullScreen 
                style={{ border: 'none' }} 
                frameBorder="0"
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade" 
              />
            </div>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center cursor-pointer pointer-events-none">
            <div className="p-6 bg-orange-500 rounded-full shadow-lg cursor-pointer animate-pulse">
              <Play className="w-12 h-12 ml-1 text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-3">
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-orange-500">24/7</div>
            <div className="text-gray-300">Open Access</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-orange-500">100+</div>
            <div className="text-gray-300">Equipment Types</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-orange-500">50+</div>
            <div className="text-gray-300">Group Classes</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;