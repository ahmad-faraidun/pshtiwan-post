'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Smartphone, Sparkles } from 'lucide-react';

export const AppDownloadSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="download" style={{
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0c1222 0%, #0e2a3d 40%, #0c3547 100%)',
      padding: 'clamp(48px, 8vw, 80px) 0',
    }}>
      {/* Grid pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.04,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '-120px', left: '-80px',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', right: '-60px',
        width: '250px', height: '250px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6,182,212,0.1), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '768px', margin: '0 auto', padding: '0 16px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '100px',
            backgroundColor: 'rgba(6,182,212,0.12)',
            border: '1px solid rgba(6,182,212,0.25)',
            color: '#67e8f9',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.03em',
            marginBottom: '20px',
          }}>
            <Smartphone style={{ width: '16px', height: '16px', color: '#22d3ee' }} />
            {t.appBadge}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ fontSize: 'clamp(24px, 5vw, 38px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.3, marginBottom: '12px' }}
        >
          {t.appTitle}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ color: 'rgba(203,213,225,0.8)', fontSize: 'clamp(13px, 2.5vw, 15px)', lineHeight: 1.7, maxWidth: '500px', margin: '0 auto 28px' }}
        >
          {t.appSubtitle}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            marginBottom: '20px',
          }}
          className="app-buttons"
        >
          {/* iOS Button */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '14px 28px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '14px',
              textDecoration: 'none',
              boxShadow: '0 8px 24px rgba(6,182,212,0.3)',
              transition: 'all 0.3s',
              width: '100%',
              maxWidth: '280px',
            }}
          >
            <svg style={{ width: '24px', height: '24px', fill: 'currentColor' }} viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.62-.76 1.05-1.82.93-2.88-.91.04-2.03.61-2.68 1.37-.58.67-1.09 1.76-.95 2.8.01 0 .04.01.07.01 1.02 0 2.05-.54 2.63-1.3" />
            </svg>
            <div style={{ textAlign: 'start' }}>
              <span style={{ fontSize: '10px', display: 'block', opacity: 0.7, letterSpacing: '0.05em', textTransform: 'uppercase' }}>iOS App</span>
              <span style={{ fontSize: '15px', fontWeight: 800 }}>{t.downloadAppStore}</span>
            </div>
          </motion.a>

          {/* Android Button */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              padding: '14px 28px',
              borderRadius: '16px',
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '14px',
              textDecoration: 'none',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.3s',
              width: '100%',
              maxWidth: '280px',
            }}
          >
            <svg style={{ width: '24px', height: '24px', fill: '#22d3ee' }} viewBox="0 0 24 24">
              <path d="M3 20.5v-17c0-.55.45-1 1-1h.23l10.3 8.5-10.3 8.5H4c-.55 0-1-.45-1-1zm14.1-7.22l-2.45-2.02 2.45-2.02 4.1 2.38c.67.39.67 1.27 0 1.66l-4.1 2.02z" />
            </svg>
            <div style={{ textAlign: 'start' }}>
              <span style={{ fontSize: '10px', display: 'block', opacity: 0.5, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#94a3b8' }}>Android App</span>
              <span style={{ fontSize: '15px', fontWeight: 800 }}>{t.downloadPlayStore}</span>
            </div>
          </motion.a>
        </motion.div>

        {/* Trust badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <Sparkles style={{ width: '14px', height: '14px', color: 'rgba(34,211,238,0.4)' }} />
          <span style={{ fontSize: '12px', color: 'rgba(148,163,184,0.6)', fontWeight: 500 }}>Free • No Ads • Secure</span>
          <Sparkles style={{ width: '14px', height: '14px', color: 'rgba(34,211,238,0.4)' }} />
        </motion.div>
      </div>
    </section>
  );
};
