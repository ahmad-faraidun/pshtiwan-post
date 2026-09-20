'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Package, Smartphone, Shield, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Info Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-cyan-300 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Package className="w-5 h-5 text-slate-950 font-bold" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                {t.companyName}
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              {t.footerDesc}
            </p>

            <div className="flex items-center gap-4 text-xs text-cyan-400 font-semibold pt-2">
              <span className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>ISO 9001 Certified</span>
              </span>
              <span>•</span>
              <span>E-Commerce Partner</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400 font-medium">
              <li>
                <a href="#services" className="hover:text-cyan-400 transition-colors">
                  {t.navServices}
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-cyan-400 transition-colors">
                  {t.navCalculator}
                </a>
              </li>
              <li>
                <a href="#coverage" className="hover:text-cyan-400 transition-colors">
                  {t.navCoverage}
                </a>
              </li>
              <li>
                <a href="#branches" className="hover:text-cyan-400 transition-colors">
                  {t.navBranches}
                </a>
              </li>
            </ul>
          </div>

          {/* App Teaser Column */}
          <div className="md:col-span-4 space-y-4 bg-slate-900/80 p-6 rounded-3xl border border-slate-800">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase">
              <Smartphone className="w-4 h-4 text-cyan-400" />
              <span>Mobile App</span>
            </div>
            <h4 className="text-base font-bold text-white">
              {t.appTeaserTitle}
            </h4>
            <p className="text-xs text-slate-400">
              {t.appTeaserSub}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold text-white flex items-center gap-2 transition-colors">
                <span>🍏 App Store</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold text-white flex items-center gap-2 transition-colors">
                <span>🤖 Google Play</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>

        </div>

        {/* Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">{t.legalTerms}</a>
            <a href="#" className="hover:text-slate-300 transition-colors">{t.privacyPolicy}</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
