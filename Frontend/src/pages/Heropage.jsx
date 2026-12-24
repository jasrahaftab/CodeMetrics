import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import FeaturesSection from '../components/FeaturesSection';
import LeaderboardPreview from '../components/LeaderboardPreview';
import FinalCTA from '../components/FinalCTA';

export default function Heropage() {
  return (
    <div style={styles.pageContainer}>
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeaturesSection />
      <LeaderboardPreview />
      <FinalCTA />
    </div>
  );
}

const styles = {
  pageContainer: {
    // maxWidth: '1280px',
    margin: '7px 12px 2px 12px',
    padding: '0 12px 60px 12px'
  }
};
