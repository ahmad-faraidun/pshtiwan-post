'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Share2, ArrowUpRight } from 'lucide-react';

export const SocialLinksSection: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    {
      name: t.whatsappBtn,
      sub: t.whatsappSub,
      href: 'https://wa.me/9647501234567',
      iconBg: 'linear-gradient(135deg, #25d366, #128c7e)',
      hoverBorder: '#25d366',
      renderIcon: () => (
        <svg style={{ width: '20px', height: '20px', fill: 'currentColor' }} viewBox="0 0 24 24">
          <path d="M12.031 0C5.396 0 .02 5.37.02 11.998c0 2.113.549 4.175 1.597 5.99L0 24l6.19-1.62c1.75.952 3.73 1.45 5.84 1.45 6.634 0 12.01-5.37 12.01-11.998C24.04 5.37 18.665 0 12.031 0zm0 21.972c-1.8 0-3.56-.48-5.11-1.39l-.36-.22-3.79.99 1.01-3.69-.24-.38a9.92 9.92 0 01-1.52-5.28c0-5.5 4.47-9.97 9.97-9.97 5.5 0 9.98 4.47 9.98 9.97s-4.48 9.97-9.94 9.97z" />
        </svg>
      ),
    },
    {
      name: t.instagramBtn,
      sub: t.instagramSub,
      href: 'https://instagram.com/pshtiwan.post',
      iconBg: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
      hoverBorder: '#e6683c',
      renderIcon: () => (
        <svg style={{ width: '20px', height: '20px', fill: 'currentColor' }} viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: t.facebookBtn,
      sub: t.facebookSub,
      href: 'https://facebook.com/pshtiwanpost',
      iconBg: 'linear-gradient(135deg, #1877f2, #0d5bbd)',
      hoverBorder: '#1877f2',
      renderIcon: () => (
        <svg style={{ width: '20px', height: '20px', fill: 'currentColor' }} viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: t.tiktokBtn,
      sub: t.tiktokSub,
      href: 'https://tiktok.com/@pshtiwanpost',
      iconBg: 'linear-gradient(135deg, #25f4ee, #fe2c55, #000000)',
      hoverBorder: '#25f4ee',
      renderIcon: () => (
        <svg style={{ width: '20px', height: '20px', fill: 'currentColor' }} viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.28-3.09 1.77-6.07 4.77-6.84 1.25-.33 2.58-.27 3.82.17v4.1c-.81-.38-1.74-.46-2.61-.25-1.02.24-1.89.94-2.26 1.92-.35.91-.21 1.98.34 2.78.53.78 1.43 1.25 2.37 1.26 1.04.03 2.05-.44 2.66-1.28.45-.61.68-1.38.67-2.14V.02z" />
        </svg>
      ),
    },
    {
      name: t.phoneBtn,
      sub: t.phoneSub,
      href: 'tel:+9647501234567',
      iconBg: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      hoverBorder: '#06b6d4',
      renderIcon: () => (
        <svg style={{ width: '20px', height: '20px', fill: 'currentColor' }} viewBox="0 0 24 24">
          <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-2.2 2.2a15.053 15.053 0 01-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1.01A11.36 11.36 0 018.57 3.9c0-.55-.45-1-1-1H3.99c-.55 0-1 .45-1 1C2.99 13.16 10.84 21 20.01 21c.55 0 1-.45 1-1v-3.62c0-.55-.45-1-1-1z" />
        </svg>
      ),
    },
    {
      name: t.emailBtn,
      sub: t.emailSub,
      href: 'mailto:info@pshtiwanpost.com',
      iconBg: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
      hoverBorder: '#0ea5e9',
      renderIcon: () => (
        <svg style={{ width: '20px', height: '20px', fill: 'currentColor' }} viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="social" style={{ padding: 'clamp(48px, 8vw, 80px) 0', backgroundColor: '#f8fafc' }}>
      <div style={{ width: '100%', maxWidth: '768px', margin: '0 auto', padding: '0 16px' }}>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '32px' }}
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
            marginBottom: '14px',
          }}>
            <Share2 style={{ width: '14px', height: '14px', color: '#06b6d4' }} />
            Social & Contact
          </span>

          <h2 style={{ fontSize: 'clamp(22px, 5vw, 32px)', fontWeight: 900, color: '#0f172a', marginBottom: '6px' }}>
            {t.socialTitle}
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b' }}>
            {t.socialSubtitle}
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '12px',
        }}>
          {socialLinks.map((item, idx) => (
            <motion.a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -3, boxShadow: '0 8px 28px rgba(0,0,0,0.08)' }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 18px',
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                textDecoration: 'none',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = item.hoverBorder; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: '14px',
                  background: item.iconBg,
                  color: '#ffffff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                  flexShrink: 0,
                }}>
                  {item.renderIcon()}
                </div>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.name}
                  </h3>
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#94a3b8', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.sub}
                  </p>
                </div>
              </div>

              <div style={{
                width: '32px', height: '32px', borderRadius: '10px',
                backgroundColor: '#f1f5f9',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                marginInlineStart: '12px',
              }}>
                <ArrowUpRight style={{ width: '16px', height: '16px', color: '#94a3b8' }} />
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};
