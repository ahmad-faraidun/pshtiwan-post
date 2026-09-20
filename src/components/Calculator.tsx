'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Calculator as CalcIcon, Scale, Send, Clock, DollarSign, Check, MapPin, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const Calculator: React.FC = () => {
  const { t, direction } = useLanguage();

  const cities = [
    { id: 'erbil', nameKey: 'hubErbil' },
    { id: 'suly', nameKey: 'hubSuly' },
    { id: 'duhok', nameKey: 'hubDuhok' },
    { id: 'kirkuk', nameKey: 'hubKirkuk' },
    { id: 'halabja', nameKey: 'hubHalabja' },
    { id: 'zakho', nameKey: 'hubZakho' },
    { id: 'baghdad', nameKey: 'hubBaghdad' },
  ];

  const [origin, setOrigin] = useState('erbil');
  const [destination, setDestination] = useState('suly');
  const [weight, setWeight] = useState(2.5);
  const [speed, setSpeed] = useState<'standard' | 'express'>('express');
  const [isBooked, setIsBooked] = useState(false);

  // Calculate live cost
  const baseCost = origin === destination ? 3000 : 4500;
  const weightCost = weight * 1000;
  const rawCostIqd = Math.round((baseCost + weightCost) * (speed === 'express' ? 1.4 : 1.0));
  const costUsd = (rawCostIqd / 1500).toFixed(2);
  const estDaysText = speed === 'express' ? (origin === destination ? '2 - 4 hrs' : '4 - 6 hrs') : '24 hrs';

  const handleBook = () => {
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 4000);
  };

  return (
    <section id="calculator" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <CalcIcon className="w-4 h-4 text-cyan-600" />
            <span>{t.calcBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900">
            {t.calcTitle}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {t.calcSubtitle}
          </p>
        </div>

        {/* Main Calculator Card */}
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-cyan-100 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Origin & Destination Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                  <span>{t.originLabel}</span>
                </label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:border-cyan-500 shadow-sm"
                >
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {t[c.nameKey as keyof typeof t]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-600" />
                  <span>{t.destLabel}</span>
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus:border-cyan-500 shadow-sm"
                >
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {t[c.nameKey as keyof typeof t]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Weight Slider */}
            <div className="space-y-3 bg-cyan-50/60 p-4 rounded-2xl border border-cyan-100">
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-800">
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-cyan-600" />
                  <span>{t.weightSliderLabel}</span>
                </span>
                <span className="text-cyan-700 font-mono text-base bg-white px-3 py-1 rounded-lg border border-cyan-200">
                  {weight.toFixed(1)} KG
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="50"
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value))}
                className="w-full cursor-pointer accent-cyan-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                <span>0.5 kg (Document)</span>
                <span>25 kg</span>
                <span>50 kg (Freight)</span>
              </div>
            </div>

            {/* Speed Toggle */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                {t.speedLabel}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSpeed('standard')}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border flex items-center justify-center gap-2 transition-all ${
                    speed === 'standard'
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{t.speedStandard}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSpeed('express')}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border flex items-center justify-center gap-2 transition-all ${
                    speed === 'express'
                      ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-500/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  <Zap className="w-4 h-4 text-cyan-200" />
                  <span>{t.speedExpress}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Live Quote Output Result Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col justify-between border border-cyan-400/30 space-y-6">
            
            <div className="space-y-4">
              <span className="text-xs text-cyan-300 font-mono uppercase tracking-wider block">
                {t.estimatedCostTitle}
              </span>
              
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-black text-white flex items-baseline gap-2">
                  <span>{rawCostIqd.toLocaleString()}</span>
                  <span className="text-sm font-bold text-cyan-400">{t.iqdUnit}</span>
                </div>
                <div className="text-xs text-slate-300 flex items-center gap-1 font-mono">
                  <span>{t.usdEquiv}</span>
                  <strong className="text-cyan-300">${costUsd} USD</strong>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>{t.estimatedDaysTitle}:</span>
                  <strong className="text-white font-bold">{estDaysText}</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Includes Insurance:</span>
                  <strong className="text-emerald-400 font-bold">100% Free</strong>
                </div>
              </div>
            </div>

            <button
              onClick={handleBook}
              disabled={isBooked}
              className="btn-cyan w-full py-4 text-sm font-bold justify-center rounded-xl shadow-lg"
            >
              {isBooked ? (
                <>
                  <Check className="w-5 h-5 text-emerald-300" />
                  <span>Shipment Request Placed!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>{t.bookShipmentBtn}</span>
                </>
              )}
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};
