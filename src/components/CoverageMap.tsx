'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, Navigation, Clock, Building2, Package, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const CoverageMap: React.FC = () => {
  const { t } = useLanguage();

  const hubs = [
    {
      id: 'erbil',
      titleKey: 'hubErbil',
      time: '2 - 4 Hours',
      branches: '6 Branches',
      capacity: '5,000+ Parcels/Day',
      badge: 'Main HQ',
      coordinates: '36.1901° N, 44.0091° E',
    },
    {
      id: 'suly',
      titleKey: 'hubSuly',
      time: '4 - 6 Hours',
      branches: '4 Branches',
      capacity: '3,800+ Parcels/Day',
      badge: 'Hub North-East',
      coordinates: '35.5570° N, 45.4359° E',
    },
    {
      id: 'duhok',
      titleKey: 'hubDuhok',
      time: '4 - 6 Hours',
      branches: '3 Branches',
      capacity: '3,000+ Parcels/Day',
      badge: 'Hub North',
      coordinates: '36.8679° N, 42.9886° E',
    },
    {
      id: 'kirkuk',
      titleKey: 'hubKirkuk',
      time: '3 - 5 Hours',
      branches: '2 Branches',
      capacity: '2,200+ Parcels/Day',
      badge: 'Central Hub',
      coordinates: '35.4681° N, 44.3922° E',
    },
    {
      id: 'halabja',
      titleKey: 'hubHalabja',
      time: '5 - 7 Hours',
      branches: '1 Branch',
      capacity: '1,200+ Parcels/Day',
      badge: 'Express Hub',
      coordinates: '35.1778° N, 45.9861° E',
    },
    {
      id: 'zakho',
      titleKey: 'hubZakho',
      time: '5 - 7 Hours',
      branches: '2 Branches',
      capacity: '1,800+ Parcels/Day',
      badge: 'Border Freight',
      coordinates: '37.1472° N, 42.6847° E',
    },
    {
      id: 'baghdad',
      titleKey: 'hubBaghdad',
      time: '12 - 24 Hours',
      branches: '5 Hubs',
      capacity: '8,000+ Parcels/Day',
      badge: 'Capital Cargo',
      coordinates: '33.3152° N, 44.3661° E',
    },
  ];

  const [activeHubId, setActiveHubId] = useState('erbil');
  const activeHub = hubs.find((h) => h.id === activeHubId) || hubs[0];

  return (
    <section id="coverage" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            <Navigation className="w-4 h-4 text-cyan-400" />
            <span>{t.coverageBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {t.coverageTitle}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            {t.coverageSubtitle}
          </p>
        </div>

        {/* Hub Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {hubs.map((hub) => (
            <button
              key={hub.id}
              onClick={() => setActiveHubId(hub.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 ${
                activeHubId === hub.id
                  ? 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/30 scale-105'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700/60'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>{t[hub.titleKey as keyof typeof t]}</span>
            </button>
          ))}
        </div>

        {/* Active Hub Info Display */}
        <motion.div
          key={activeHub.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-card-dark p-8 rounded-3xl border border-cyan-400/30 max-w-4xl mx-auto shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
                  <span>{t[activeHub.titleKey as keyof typeof t]}</span>
                </h3>
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-bold">
                  {activeHub.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{t.avgDeliveryTime}</span>
                  </span>
                  <strong className="text-sm font-bold text-cyan-300 mt-1 block">
                    {activeHub.time}
                  </strong>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{t.branchesCount}</span>
                  </span>
                  <strong className="text-sm font-bold text-white mt-1 block">
                    {activeHub.branches}
                  </strong>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Package className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{t.dailyCapacity}</span>
                  </span>
                  <strong className="text-sm font-bold text-emerald-400 mt-1 block">
                    {activeHub.capacity}
                  </strong>
                </div>
              </div>
            </div>

            {/* Visual Graphic Badge */}
            <div className="md:col-span-5 bg-gradient-to-tr from-cyan-950 to-slate-900 p-6 rounded-2xl border border-cyan-500/20 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Navigation className="w-8 h-8 animate-pulse" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">GPS Coordinates</p>
                <p className="text-sm font-bold text-cyan-300 font-mono">{activeHub.coordinates}</p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Active 24/7 Dispatch</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
