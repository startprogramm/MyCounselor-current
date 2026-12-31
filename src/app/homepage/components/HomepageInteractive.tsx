'use client';

import React from 'react';
import HeroSection from './HeroSection';
import QuickAccessCards from './QuickAccessCards';
import StatsSection from './StatsSection';
import VideosSection from './VideosSection';
import FeaturesSection from './FeaturesSection';
import TestimonialsSection from './TestimonialsSection';
import CTASection from './CTASection';
import TrustSignalsSection from './TrustSignalsSection';
import Footer from './Footer';
import type { YouTubeVideo } from '@/lib/youtube';

interface HomepageInteractiveProps {
  videos: YouTubeVideo[];
}

const HomepageInteractive = ({ videos }: HomepageInteractiveProps) => {
  return (
    <>
      <HeroSection />
      <QuickAccessCards />
      <StatsSection />
      <VideosSection videos={videos} />
      <FeaturesSection />
      <TestimonialsSection />
      <TrustSignalsSection />
      <CTASection />
      <Footer />
    </>
  );
};

export default HomepageInteractive;