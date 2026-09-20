'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Zap, MapPin, ShieldCheck, Headphones, Truck, PackageCheck, Award } from 'lucide-react';

export const CompanyInfoSection: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Zap, title: t.feature1Title, desc: t.feature1Desc, color: '#f59e0b', bg: '#fffbeb' },
    { icon: MapPin, title: t.feature2Title, desc: t.feature2Desc, color: '#10b981', bg: '#ecfdf5' },
    { icon: ShieldCheck, title: t.feature3Title, desc: t.feature3Desc, color: '#3b82f6', bg: '#eff6ff' },
    { icon: Headphones, title: t.feature4Title, desc: t.feature4Desc, color: '#06b6d4', bg: '#ecfeff' },
  ];

  const stats = [
    { label: 'بەستەی گەیەندراو', value: '+250,000', icon: PackageCheck },
    { label: 'گەیشتن لەکاتی خۆیدا', value: '99.6%', icon: Award },
    { label: 'شاری داپۆشراو', value: '+18', icon: MapPin },
    { label: 'ئۆتۆمبێلی گەیاندن', value: '+120', icon: Truck },
  ];

  return (
    <section id="about" style={{ paddingTop: '100px', paddingBottom: '48px', background: 'linear-gradient(180deg, #ecfeff 0%, #f8fafc 50%, #ffffff 100%)' }}>
      <div style={{ width: '100%', maxWidth: '768px', margin: '0 auto', padding: '0 16px' }}>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '100px',
            backgroundColor: '#ecfeff',
            border: '1px solid #a5f3fc',
            color: '#0e7490',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.03em',
            marginBottom: '16px',
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#06b6d4', animation: 'pulse 2s infinite' }} />
            {t.companyName}
          </span>

          <h1 style={{ fontSize: 'clamp(28px, 6vw, 42px)', fontWeight: 900, color: '#0f172a', lineHeight: 1.2, marginBottom: '12px' }}>
            {t.heroTitle}
          </h1>

          <p className="cyan-gradient-text" style={{ fontSize: 'clamp(15px, 3vw, 19px)', fontWeight: 700, maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
            {t.heroTagline}
          </p>
        </motion.div>

        {/* About Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: 'clamp(20px, 4vw, 36px)',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
            marginBottom: '24px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Top accent line */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, #06b6d4, transparent)' }} />

          <h2 style={{ fontSize: 'clamp(17px, 3vw, 21px)', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'linear-gradient(135deg, #22d3ee, #0891b2)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(6,182,212,0.25)',
              flexShrink: 0,
            }}>
              <Truck style={{ width: '20px', height: '20px' }} />
            </div>
            <span>{t.aboutHeading}</span>
          </h2>
          <p style={{ color: '#475569', fontSize: 'clamp(13px, 2.5vw, 15px)', lineHeight: 1.9, marginBottom: '10px' }}>
            {t.aboutParagraph1}
          </p>
          <p style={{ color: '#94a3b8', fontSize: 'clamp(12px, 2vw, 14px)', lineHeight: 1.85 }}>
            {t.aboutParagraph2}
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
          gap: '16px',
          marginBottom: '24px',
        }}>
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  padding: '24px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
                  cursor: 'default',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#a5f3fc'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; }}
              >
                <div style={{
                  width: '48px', height: '48px', borderRadius: '14px',
                  backgroundColor: feat.bg,
                  color: feat.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '16px',
                }}>
                  <Icon style={{ width: '22px', height: '22px' }} />
                </div>
                <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
                  {feat.title}
                </h3>
                <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.7 }}>
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: 'clamp(16px, 3vw, 28px)',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, transparent, #22d3ee, transparent)', opacity: 0.6 }} />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(40%, 200px), 1fr))',
            gap: '12px',
          }}>
            {stats.map((st, sIdx) => {
              const StIcon = st.icon;
              return (
                <motion.div
                  key={sIdx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: sIdx * 0.08, duration: 0.4 }}
                  style={{
                    textAlign: 'center',
                    padding: '16px 12px',
                    borderRadius: '14px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #f1f5f9',
                  }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    backgroundColor: '#ecfeff', color: '#0891b2',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 8px',
                  }}>
                    <StIcon style={{ width: '18px', height: '18px' }} />
                  </div>
                  <div style={{ fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: 900, color: '#0f172a' }}>
                    {st.value}
                  </div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', marginTop: '2px' }}>
                    {st.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
