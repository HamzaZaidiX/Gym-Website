import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Amenities from './components/Amenities';
import Trainers from './components/Trainers';
import VideoSection from './components/VideoSection';
import Timetable from './components/Timetable';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Registration from './components/Registration';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Amenities />
      <Trainers />
      <VideoSection />
      <Timetable />
      <Pricing />
      <Testimonials />
      <Registration />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;