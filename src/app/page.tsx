'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { CompanyInfoSection } from '@/components/CompanyInfoSection';
import { AppDownloadSection } from '@/components/AppDownloadSection';
import { SocialLinksSection } from '@/components/SocialLinksSection';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      {/* Header Navigation */}
      <Navbar />

      {/* Company Info Hero */}
      <CompanyInfoSection />

      {/* App Download Links (App Store & Play Store) */}
      <AppDownloadSection />

      {/* Social Media Links Hub */}
      <SocialLinksSection />

      {/* Frequently Asked Questions (FAQ) Accordion */}
      <FaqSection />

      {/* Simple Footer */}
      <Footer />
    </main>
  );
}
