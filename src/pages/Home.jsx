
import React from 'react';
import Hero from '../components/Hero';
import Introduction from '../components/Introduction';
import FeaturedSongs from '../components/FeaturedSongs';
import LegacyHighlight from '../components/LegacyHighlight';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <div>
      <Hero />
      <Introduction />
      <FeaturedSongs />
      <LegacyHighlight />
      <CTA />
    </div>
  );
}
