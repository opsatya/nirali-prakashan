import React from 'react';
import Hero from '../components/home/Hero';
import NewArrivals from '../components/home/NewArrivals';
import FeaturedBooks from '../components/home/FeaturedBooks';

const HomePage = () => {
  return (
    <div className="homepage-container">
      <Hero />
      <NewArrivals />
      <FeaturedBooks />
    </div>
  );
};

export default HomePage;
