'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Globe, ChevronDown, Menu, X, Sun, Mountain, TreePalm } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t, direction } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const languageOptions: { code: Language; name: string; icon: React.ReactNode }[] = [
    { code: 'ckb', name: 'کوردی (سۆرانی)', icon: <Sun style={{ width: '16px', height: '16px', color: '#f59e0b' }} /> },
    { code: 'bad', name: 'کوردی (بادینی)', icon: <Mountain style={{ width: '16px', height: '16px', color: '#059669' }} /> },
    { code: 'ar', name: 'العربية', icon: <TreePalm style={{ width: '16px', height: '16px', color: '#16a34a' }} /> },
    { code: 'en', name: 'English', icon: <Globe style={{ width: '16px', height: '16px', color: '#3b82f6' }} /> },
  ];

  const currentLang = languageOptions.find((l) => l.code === language) || languageOptions[0];

  const navLinks = [
    { label: t.navAbout, href: '#about' },
    { label: t.navApps, href: '#download' },
    { label: t.navSocial, href: '#social' },
    { label: t.navFaq, href: '#faq' },
  ];

  const scrollToTarget = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (!element) return;

    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;

    const startPosition = window.scrollY;
    const distance = offsetPosition - startPosition;
    const duration = 500;
    let start: number | null = null;

    const animation = (currentTime: number) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // easeInOutCubic for a smooth start, fast middle, and smooth end
      const ease = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      
      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: scrolled ? 'rgba(255,255,255,0.92)' : '#ffffff',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(6,182,212,0.15)' : '1px solid #e2e8f0',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '768px',
          margin: '0 auto',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <motion.div
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #22d3ee, #06b6d4, #0e7490)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(6,182,212,0.35)',
            }}
          >
            <Package style={{ width: '20px', height: '20px' }} />
          </div>
          <div>
            <span style={{ fontSize: '17px', fontWeight: 800, color: '#0f172a', display: 'block', lineHeight: 1.1 }}>
              {t.companyName}
            </span>
            <span className="cyan-gradient-text" style={{ fontSize: '11px', fontWeight: 700, display: 'block', marginTop: '2px' }}>
              {t.companySubName}
            </span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToTarget(link.href); }}
                style={{
                  padding: '8px 16px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#64748b',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#0891b2';
                  e.currentTarget.style.backgroundColor = 'rgba(6,182,212,0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#64748b';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Language Selector */}
          <div ref={langRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '12px',
                backgroundColor: '#f1f5f9',
                border: '1px solid #e2e8f0',
                color: '#475569',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <Globe style={{ width: '14px', height: '14px', color: '#06b6d4' }} />
              <span className="lang-name-full" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>{currentLang.icon} {currentLang.name}</span>
              <span className="lang-name-short" style={{ display: 'flex', alignItems: 'center' }}>{currentLang.icon}</span>
              <motion.div animate={{ rotate: langOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown style={{ width: '14px', height: '14px', color: '#94a3b8' }} />
              </motion.div>
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    ...(direction === 'rtl' ? { left: 0 } : { right: 0 }),
                    marginTop: '8px',
                    width: '200px',
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.12)',
                    border: '1px solid #e2e8f0',
                    padding: '6px 0',
                    zIndex: 50,
                  }}
                >
                  {languageOptions.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => {
                        setLanguage(opt.code);
                        setLangOpen(false);
                      }}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 16px',
                        fontSize: '12px',
                        fontWeight: 700,
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                        backgroundColor: language === opt.code ? '#ecfeff' : 'transparent',
                        color: language === opt.code ? '#0e7490' : '#475569',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{opt.icon}</span>
                      <span>{opt.name}</span>
                      {language === opt.code && (
                        <div style={{
                          marginInlineStart: 'auto',
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: '#06b6d4',
                        }} />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-toggle"
            style={{
              padding: '8px',
              borderRadius: '10px',
              color: '#64748b',
              cursor: 'pointer',
              border: 'none',
              backgroundColor: 'transparent',
            }}
          >
            {mobileMenuOpen ? <X style={{ width: '22px', height: '22px' }} /> : <Menu style={{ width: '22px', height: '22px' }} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="mobile-nav-drawer"
            style={{ overflow: 'hidden', borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff' }}
          >
            <nav style={{ display: 'flex', flexDirection: 'column', padding: '12px 16px', gap: '4px' }}>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.href}
                  initial={{ x: direction === 'rtl' ? 20 : -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.06 }}
                  onClick={(e) => { e.preventDefault(); scrollToTarget(link.href); }}
                  whileTap={{ scale: 0.95, backgroundColor: '#ecfeff', color: '#0891b2' }}
                  style={{
                    padding: '12px 16px',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: '#334155',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
