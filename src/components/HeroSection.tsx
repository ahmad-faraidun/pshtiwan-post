'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Search, ShieldCheck, Zap, ArrowRight, ArrowLeft, Truck, Package, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  onOpenTracking: (code: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenTracking }) => {
  const { t, direction } = useLanguage();
  const [trackCodeInput, setTrackCodeInput] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const codeToUse = trackCodeInput.trim() || 'PSP-88219';
    onOpenTracking(codeToUse);
  };

  const handleSampleClick = (code: string) => {
    setTrackCodeInput(code);
    onOpenTracking(code);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-900 text-white">
      {/* Dynamic Cyan Grid & Ambient Glow Layers */}
      <div className="absolute inset-0 bg-cyan-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-sky-400/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left / Main Text Column */}
          <motion.div
            initial={{ opacity: 0, x: direction === 'rtl' ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Pulsing Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-950/80 border border-cyan-400/30 text-cyan-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-cyan-950/50">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
              </span>
              <span>{t.heroBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.2]">
              {t.heroTitleMain}{' '}
              <span className="gradient-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-200 bg-clip-text text-transparent">
                {t.heroTitleGradient}
              </span>{' '}
              {t.heroTitleEnd}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Interactive Tracking Bar Widget */}
            <div className="w-full max-w-xl mt-4">
              <form
                onSubmit={handleTrackSubmit}
                className="glass-card-dark p-2 sm:p-2.5 rounded-2xl flex flex-col sm:flex-row items-center gap-3 border border-cyan-400/30 shadow-2xl shadow-cyan-950/80"
              >
                <div className="relative w-full flex items-center">
                  <Search className={`absolute ${direction === 'rtl' ? 'right-4' : 'left-4'} w-5 h-5 text-cyan-400`} />
                  <input
                    type="text"
                    value={trackCodeInput}
                    onChange={(e) => setTrackCodeInput(e.target.value)}
                    placeholder={t.trackInputPlaceholder}
                    className={`w-full bg-slate-900/70 border border-slate-700/80 text-white placeholder-slate-400 rounded-xl py-3.5 ${
                      direction === 'rtl' ? 'pr-12 pl-4' : 'pl-12 pr-4'
                    } focus:outline-none focus:border-cyan-400 text-sm sm:text-base font-medium transition-colors`}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-cyan w-full sm:w-auto py-3.5 px-7 text-sm font-bold shrink-0 rounded-xl"
                >
                  <Zap className="w-4 h-4 fill-cyan-950 stroke-none" />
                  <span>{t.trackActionBtn}</span>
                </button>
              </form>

              {/* Sample Tracking Badges */}
              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-400">
                <span className="font-semibold">{t.sampleTrackCode}:</span>
                <button
                  onClick={() => handleSampleClick('PSP-88219')}
                  className="px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-900/60 transition-colors font-mono"
                >
                  PSP-88219 (Delivered)
                </button>
                <button
                  onClick={() => handleSampleClick('PSP-55102')}
                  className="px-2.5 py-1 rounded-md bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-900/60 transition-colors font-mono"
                >
                  PSP-55102 (In Transit)
                </button>
              </div>
            </div>

            {/* Trust Bullet Items */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 w-full max-w-xl text-slate-300 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>100% Guaranteed</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>City & Cargo Express</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>24/7 Tracking</span>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Animated Cyber Courier Visual Artwork */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Animated Glowing Ring Backdrop */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/30 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-cyan-500/20" />
              
              {/* Central Glowing Hero Box */}
              <div className="absolute inset-8 rounded-3xl bg-gradient-to-tr from-cyan-900/90 via-cyan-950 to-slate-900 border border-cyan-400/40 backdrop-blur-xl shadow-2xl flex flex-col items-center justify-center p-6 text-center animate-float">
                
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 to-sky-300 p-0.5 shadow-lg shadow-cyan-500/40 mb-4 flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <Package className="w-10 h-10 text-cyan-400 animate-pulse" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-lg font-black text-white flex items-center justify-center gap-2">
                    <span>Pshtiwan Express</span>
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </div>
                  <p className="text-xs text-cyan-300 font-mono">CODE: PSP-LIVE-CONNECTED</p>
                </div>

                {/* Floating Micro Status Pill */}
                <div className="mt-4 px-3 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 text-xs font-semibold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>{t.heroLiveStatus}</span>
                </div>

              </div>

              {/* Floating Orbiting Badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md text-slate-900 p-3 rounded-2xl shadow-xl border border-cyan-200 flex items-center gap-3 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600 font-bold text-sm">
                  ⚡ 4h
                </div>
                <div className="text-xs">
                  <p className="font-bold">Erbil ➔ Sulaymaniyah</p>
                  <p className="text-slate-500">Express Delivery</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 bg-slate-900/90 text-white p-3 rounded-2xl shadow-xl border border-cyan-500/40 flex items-center gap-3 z-20"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-sm">
                  📦 99.6%
                </div>
                <div className="text-xs">
                  <p className="font-bold text-cyan-300">On-Time Arrival</p>
                  <p className="text-slate-400">Guaranteed Service</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
