import React, { useState } from 'react';
import { Instagram, X } from 'lucide-react';
 
interface Trainer {
  id: number;
  name: string;
  specialty: string;
  image: string;
  instagram: string;
  bio: string;
  achievements: string[];
}

const Trainers = () => {
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);

  const trainers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      specialty: 'Strength Training & Powerlifting',
      image: 'https://images.pexels.com/photos/3757941/pexels-photo-3757941.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      instagram: '@sarahfit',
      bio: 'Sarah is a certified strength coach with 8 years of experience. She specializes in powerlifting and has helped hundreds of clients achieve their strength goals.',
      achievements: ['NASM Certified', 'Powerlifting Champion 2022', '8+ Years Experience']
    },
    {
      id: 2,
      name: 'Mike Rodriguez',
      specialty: 'HIIT & Cardio Training',
      image: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      instagram: '@mikehiit',
      bio: 'Mike brings high energy to every workout. His HIIT programs are designed to maximize fat burn and improve cardiovascular health.',
      achievements: ['ACE Certified', 'Group Fitness Specialist', '6+ Years Experience']
    },
    {
      id: 3,
      name: 'Emma Chen',
      specialty: 'Yoga & Flexibility',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      instagram: '@emmayoga',
      bio: 'Emma combines traditional yoga practices with modern fitness techniques to improve flexibility, balance, and mindfulness.',
      achievements: ['RYT 500 Certified', 'Flexibility Specialist', '10+ Years Experience']
    },
    {
      id: 4,
      name: 'David Thompson',
      specialty: 'Bodybuilding & Nutrition',
      image: 'https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
      instagram: '@davidbuild',
      bio: 'David is a competitive bodybuilder and nutrition expert who helps clients build muscle and optimize their diet for peak performance.',
      achievements: ['Nutrition Specialist', '12+ Years Experience']
    }
  ];

  return (
    <section id="trainers" className="py-20 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Meet Our <span className="text-orange-500">Trainers</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 bg-orange-500"></div>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Expert trainers dedicated to helping you achieve your fitness goals
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="overflow-hidden transition-all duration-300 transform bg-white shadow-lg cursor-pointer rounded-xl hover:shadow-2xl hover:-translate-y-2"
              onClick={() => setSelectedTrainer(trainer)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="object-cover w-full h-64 transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-black/50 to-transparent hover:opacity-100"></div>
              </div>
              
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {trainer.name}
                </h3>
                <p className="mb-4 font-semibold text-orange-500">
                  {trainer.specialty}
                </p>
                <div className="flex items-center justify-center">
                  <a
                    href="#"
                    className="flex items-center text-gray-600 transition-colors hover:text-orange-500"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Instagram className="w-5 h-5 mr-2" />
                    {trainer.instagram}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedTrainer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="w-full max-w-2xl overflow-y-auto bg-white rounded-xl max-h-90vh">
              <div className="relative">
                <button
                  onClick={() => setSelectedTrainer(null)}
                  className="absolute p-2 text-gray-500 bg-white rounded-full shadow-lg top-4 right-4 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <img
                      src={selectedTrainer.image}
                      alt={selectedTrainer.name}
                      className="object-cover w-24 h-24 mr-6 rounded-full"
                    />
                    <div>
                      <h3 className="mb-2 text-2xl font-bold text-gray-900">
                        {selectedTrainer.name}
                      </h3>
                      <p className="text-lg font-semibold text-orange-500">
                        {selectedTrainer.specialty}
                      </p>
                    </div>
                  </div>
                  
                  <p className="mb-6 leading-relaxed text-gray-600">
                    {selectedTrainer.bio}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="mb-3 text-lg font-semibold text-gray-900">
                      Achievements & Certifications
                    </h4>
                    <ul className="space-y-2">
                      {selectedTrainer.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 mr-3 bg-orange-500 rounded-full"></div>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <a
                      href={`https://instagram.com/${selectedTrainer.instagram.substring(1)}`}
                      className="flex items-center text-gray-600 text-orange-500 transition-colors hover:underline hover:text-orange-400"
                    >
                      <Instagram className="w-5 h-5 mr-2" />
                      Follow {selectedTrainer.instagram}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Trainers;