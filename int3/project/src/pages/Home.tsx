import React from 'react';
import Hero from '../components/Hero';
import FeaturedTours from '../components/FeaturedTours';
import Destinations from '../components/Destinations';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedTours />
      <Destinations />
      <About />
      <Testimonials />
      <Newsletter />
    </>
  );
};

export default Home;