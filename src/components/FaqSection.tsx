'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const { t } = useLanguage();

  const faqItems = [
    { q: t.faq1Q, a: t.faq1A },
    { q: t.faq2Q, a: t.faq2A },
    { q: t.faq3Q, a: t.faq3A },
    { q: t.faq4Q, a: t.faq4A },
    { q: t.faq5Q, a: t.faq5A },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" style={{ padding: 'clamp(48px, 8vw, 80px) 0', backgroundColor: '#ffffff' }}>
      <div style={{ width: '100%', maxWidth: '768px', margin: '0 auto', padding: '0 16px' }}>

        {/* Header */}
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
            <MessageCircleQuestion style={{ width: '14px', height: '14px', color: '#06b6d4' }} />
            FAQ
          </span>

          <h2 style={{ fontSize: 'clamp(22px, 5vw, 32px)', fontWeight: 900, color: '#0f172a', marginBottom: '6px' }}>
            {t.faqTitle}
          </h2>
          <p style={{ fontSize: '13px', color: '#64748b' }}>
            {t.faqSubtitle}
          </p>
        </motion.div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                style={{
                  borderRadius: '16px',
                  border: isOpen ? '1px solid #a5f3fc' : '1px solid #e2e8f0',
                  backgroundColor: isOpen ? '#f0fdfa' : '#ffffff',
                  boxShadow: isOpen ? '0 4px 20px rgba(6,182,212,0.08)' : '0 1px 4px rgba(0,0,0,0.02)',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                }}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  style={{
                    width: '100%',
                    textAlign: 'inherit',
                    padding: 'clamp(14px, 3vw, 20px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    cursor: 'pointer',
                    border: 'none',
                    backgroundColor: 'transparent',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '10px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '12px', fontWeight: 900,
                      flexShrink: 0,
                      background: isOpen ? 'linear-gradient(135deg, #06b6d4, #0891b2)' : '#f1f5f9',
                      color: isOpen ? '#ffffff' : '#94a3b8',
                      boxShadow: isOpen ? '0 4px 12px rgba(6,182,212,0.25)' : 'none',
                      transition: 'all 0.3s',
                    }}>
                      {idx + 1}
                    </div>
                    <span style={{
                      fontWeight: 700,
                      fontSize: 'clamp(13px, 2.5vw, 15px)',
                      color: isOpen ? '#0e7490' : '#334155',
                      transition: 'color 0.3s',
                    }}>
                      {item.q}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{
                      width: '32px', height: '32px', borderRadius: '10px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                      backgroundColor: isOpen ? '#06b6d4' : '#f1f5f9',
                      color: isOpen ? '#ffffff' : '#94a3b8',
                      boxShadow: isOpen ? '0 4px 12px rgba(6,182,212,0.25)' : 'none',
                      transition: 'background-color 0.3s, color 0.3s',
                    }}
                  >
                    <ChevronDown style={{ width: '16px', height: '16px' }} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{
                        padding: '0 clamp(14px, 3vw, 20px) clamp(14px, 3vw, 20px)',
                        paddingInlineStart: 'clamp(58px, 8vw, 64px)',
                      }}>
                        <div style={{
                          width: '100%', height: '1px',
                          background: 'linear-gradient(90deg, transparent, #a5f3fc, transparent)',
                          marginBottom: '14px',
                        }} />
                        <p style={{ color: '#475569', fontSize: 'clamp(12px, 2vw, 14px)', lineHeight: 1.85 }}>
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
