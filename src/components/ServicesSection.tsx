'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Zap, Globe2, ShoppingBag, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const ServicesSection: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      id: 'express',
      icon: Zap,
      title: t.service1Title,
      badge: t.service1Badge,
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      desc: t.service1Desc,
      features: [t.service1Feat1, t.service1Feat2, t.service1Feat3],
    },
    {
      id: 'international',
      icon: Globe2,
      title: t.service2Title,
      badge: t.service2Badge,
      badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      desc: t.service2Desc,
      features: [t.service2Feat1, t.service2Feat2, t.service2Feat3],
    },
    {
      id: 'ecommerce',
      icon: ShoppingBag,
      title: t.service3Title,
      badge: t.service3Badge,
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      desc: t.service3Desc,
      features: [t.service3Feat1, t.service3Feat2, t.service3Feat3],
    },
    {
      id: 'special',
      icon: ShieldCheck,
      title: t.service4Title,
      badge: t.service4Badge,
      badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
      desc: t.service4Desc,
      features: [t.service4Feat1, t.service4Feat2, t.service4Feat3],
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 relative overflow-hidden text-white">
      {/* Background Subtle Ambient Lights */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <span>{t.servicesSubtitle}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            {t.servicesTitle}
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="glass-card-dark p-8 rounded-3xl border border-slate-800 hover:border-cyan-400/50 shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-300">
                      <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                        <IconComponent className="w-7 h-7 text-cyan-300" />
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${service.badgeColor}`}>
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="pt-6 border-t border-slate-800/80 space-y-2.5">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
