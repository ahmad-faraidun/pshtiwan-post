'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/types';
import { Package, Globe, Menu, X, ChevronDown, Search, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenTracking: (code?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTracking }) => {
  const { language, setLanguage, t, direction } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languageOptions: { code: Language; name: string; flag: string }[] = [
    { code: 'ckb', name: 'کوردی (سۆرانی)', flag: '☀️' },
    { code: 'bad', name: 'کوردی (بادینی)', flag: '⛰️' },
    { code: 'ar', name: 'العربية', flag: '🌴' },
    { code: 'en', name: 'English', flag: '🌐' },
  ];

  const currentLang = languageOptions.find((l) => l.code === language) || languageOptions[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-cyan-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-600 via-cyan-400 to-cyan-300 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform duration-300">
              <Package className="w-6 h-6 text-white transform group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-cyan-600 transition-colors">
                {t.companyName}
              </span>
              <span className="text-xs text-cyan-600 font-semibold tracking-wide">
                {t.companySubName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-slate-700">
            <a href="#" className="hover:text-cyan-600 transition-colors">
              {t.navHome}
            </a>
            <a href="#services" className="hover:text-cyan-600 transition-colors">
              {t.navServices}
            </a>
            <a href="#calculator" className="hover:text-cyan-600 transition-colors">
              {t.navCalculator}
            </a>
            <a href="#coverage" className="hover:text-cyan-600 transition-colors">
              {t.navCoverage}
            </a>
            <a href="#branches" className="hover:text-cyan-600 transition-colors">
              {t.navBranches}
            </a>
          </nav>

          {/* Right Action Controls (Lang Switcher & Track Button) */}
          <div className="hidden sm:flex items-center gap-4">
            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-cyan-50 border border-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                aria-expanded={langMenuOpen}
              >
                <Globe className="w-4 h-4 text-cyan-600" />
                <span>{currentLang.flag} {currentLang.name}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${langMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute ${direction === 'rtl' ? 'left-0' : 'right-0'} mt-2 w-48 bg-white rounded-2xl shadow-xl border border-cyan-100 py-2 z-50 overflow-hidden`}
                  >
                    {languageOptions.map((opt) => (
                      <button
                        key={opt.code}
                        onClick={() => {
                          setLanguage(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                          language === opt.code
                            ? 'bg-cyan-50 text-cyan-700 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-base">{opt.flag}</span>
                        <span>{opt.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Track Package Action Button */}
            <button
              onClick={() => onOpenTracking('PSP-88219')}
              className="btn-cyan text-sm py-2.5 px-5"
            >
              <Search className="w-4 h-4" />
              <span>{t.navTrackBtn}</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-700"
            >
              <Globe className="w-5 h-5 text-cyan-600" />
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-cyan-600 text-white shadow-md shadow-cyan-500/30"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown & Lang Popup */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden bg-white border-b border-cyan-100 px-4 pt-4 pb-6 space-y-4 shadow-xl"
          >
            <nav className="flex flex-col space-y-3 font-semibold text-slate-700">
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600">
                {t.navHome}
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600">
                {t.navServices}
              </a>
              <a href="#calculator" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600">
                {t.navCalculator}
              </a>
              <a href="#coverage" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600">
                {t.navCoverage}
              </a>
              <a href="#branches" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-600">
                {t.navBranches}
              </a>
            </nav>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                {languageOptions.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLanguage(opt.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                      language === opt.code
                        ? 'bg-cyan-500 text-white border-cyan-500'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.name}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTracking('PSP-88219');
                }}
                className="btn-cyan w-full justify-center py-3 text-sm"
              >
                <Search className="w-4 h-4" />
                <span>{t.navTrackBtn}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
