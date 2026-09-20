'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Star, Quote, MessageSquareQuote } from 'lucide-react';
import { motion } from 'framer-motion';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();

  const reviews = [
    {
      name: t.testim1Name,
      role: t.testim1Role,
      text: t.testim1Text,
      rating: 5,
      avatarBg: 'bg-cyan-600',
    },
    {
      name: t.testim2Name,
      role: t.testim2Role,
      text: t.testim2Text,
      rating: 5,
      avatarBg: 'bg-sky-600',
    },
    {
      name: t.testim3Name,
      role: t.testim3Role,
      text: t.testim3Text,
      rating: 5,
      avatarBg: 'bg-teal-600',
    },
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            <MessageSquareQuote className="w-4 h-4 text-cyan-400" />
            <span>{t.testimBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {t.testimTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card-dark p-8 rounded-3xl border border-slate-800 hover:border-cyan-400/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-cyan-500/30" />
                </div>
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-800">
                <div className={`w-10 h-10 rounded-full ${rev.avatarBg} flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                  <p className="text-xs text-cyan-400 font-medium">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
