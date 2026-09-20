'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Package, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      background: 'linear-gradient(180deg, #0f172a 0%, #020617 100%)',
      padding: 'clamp(36px, 6vw, 56px) 0',
    }}>
      <div style={{ width: '100%', maxWidth: '768px', margin: '0 auto', padding: '0 16px' }}>

        {/* Gradient line */}
        <div style={{
          width: '100%', height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.35), transparent)',
          marginBottom: 'clamp(24px, 4vw, 40px)',
        }} />

        <div className="footer-layout"
        >
          {/* Logo */}
          <motion.div
            style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #22d3ee, #0891b2)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(6,182,212,0.25)',
            }}>
              <Package style={{ width: '20px', height: '20px' }} />
            </div>
            <div>
              <span style={{ fontWeight: 800, fontSize: '14px', color: '#ffffff', display: 'block' }}>
                {t.companyName}
              </span>
              <span style={{ fontSize: '10px', color: 'rgba(34,211,238,0.5)', fontWeight: 500, display: 'block' }}>
                {t.companySubName}
              </span>
            </div>
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              fontSize: '11px', color: '#64748b', fontWeight: 500,
            }}
          >
            {t.footerCopyright}
            <Heart style={{ width: '12px', height: '12px', color: 'rgba(6,182,212,0.4)' }} />
          </motion.p>

          {/* Scroll to Top */}
          <motion.button
            onClick={scrollToTop}
            style={{
              width: '40px', height: '40px', borderRadius: '12px',
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              color: '#94a3b8',
              transition: 'all 0.3s',
            }}
            whileHover={{ y: -3, backgroundColor: 'rgba(6,182,212,0.15)', borderColor: 'rgba(6,182,212,0.3)' }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ArrowUp style={{ width: '16px', height: '16px' }} />
          </motion.button>

        </div>
      </div>
    </footer>
  );
};
