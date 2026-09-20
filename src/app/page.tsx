'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { Calculator } from '@/components/Calculator';
import { CoverageMap } from '@/components/CoverageMap';
import { CompanyStats } from '@/components/CompanyStats';
import { Testimonials } from '@/components/Testimonials';
import { BranchesSection } from '@/components/BranchesSection';
import { Footer } from '@/components/Footer';
import { TrackingModal } from '@/components/TrackingModal';

export default function Home() {
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [activeTrackingCode, setActiveTrackingCode] = useState('PSP-88219');

  const handleOpenTracking = (code?: string) => {
    if (code) {
      setActiveTrackingCode(code);
    }
    setIsTrackingOpen(true);
  };

  const handleCloseTracking = () => {
    setIsTrackingOpen(false);
  };

  return (
    <main className="min-h-screen bg-slate-900 selection:bg-cyan-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar onOpenTracking={handleOpenTracking} />

      {/* Hero Banner with Quick Tracker Input */}
      <HeroSection onOpenTracking={handleOpenTracking} />

      {/* Services Grid */}
      <ServicesSection />

      {/* Rate Calculator */}
      <Calculator />

      {/* Coverage Network Map */}
      <CoverageMap />

      {/* Company Trust Stats */}
      <CompanyStats />

      {/* Customer Testimonials */}
      <Testimonials />

      {/* Branch Locator & Contact Hub */}
      <BranchesSection />

      {/* Footer */}
      <Footer />

      {/* Live Tracking Status Modal */}
      <TrackingModal
        isOpen={isTrackingOpen}
        onClose={handleCloseTracking}
        trackingCode={activeTrackingCode}
      />
    </main>
  );
}
