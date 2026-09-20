'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Package, Award, MapPin, Truck, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const CompanyStats: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    {
      icon: Package,
      value: t.statPackages,
      label: t.statPackagesDesc,
      color: 'from-cyan-500 to-sky-400',
    },
    {
      icon: Award,
      value: t.statRate,
      label: t.statRateDesc,
      color: 'from-emerald-400 to-teal-500',
    },
    {
      icon: MapPin,
      value: t.statCities,
      label: t.statCitiesDesc,
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Truck,
      value: t.statVehicles,
      label: t.statVehiclesDesc,
      color: 'from-indigo-400 to-cyan-500',
    },
  ];

  return (
    <section className="py-20 bg-white relative border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
            {t.statsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200/80 text-center hover:border-cyan-300 transition-colors shadow-sm"
              >
                <div className={`w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
