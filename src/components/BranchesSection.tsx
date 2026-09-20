'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, Phone, Clock, Send, CheckCircle2, Building, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export const BranchesSection: React.FC = () => {
  const { t } = useLanguage();

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', phone: '', subject: '', message: '' });
    }, 4000);
  };

  const branches = [
    {
      cityKey: 'hubErbil',
      addrKey: 'branchErbilAddr',
      phone: '+964 750 123 4567',
      hoursKey: 'hoursText',
    },
    {
      cityKey: 'hubSuly',
      addrKey: 'branchSulyAddr',
      phone: '+964 770 987 6543',
      hoursKey: 'hoursText',
    },
    {
      cityKey: 'hubDuhok',
      addrKey: 'branchDuhokAddr',
      phone: '+964 750 456 7890',
      hoursKey: 'hoursText',
    },
  ];

  return (
    <section id="branches" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <Building className="w-4 h-4 text-cyan-600" />
            <span>{t.navBranches}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900">
            {t.branchesTitle}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            {t.branchesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Branch Locations List */}
          <div className="lg:col-span-6 space-y-6">
            {branches.map((b, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-cyan-400 hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-cyan-600" />
                    <span>{t[b.cityKey as keyof typeof t]}</span>
                  </h3>
                  <a
                    href={`tel:${b.phone.replace(/\s/g, '')}`}
                    className="text-xs font-bold text-cyan-700 bg-cyan-50 px-3 py-1.5 rounded-full border border-cyan-200 hover:bg-cyan-100 transition-colors flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-cyan-600" />
                    <span>{b.phone}</span>
                  </a>
                </div>

                <p className="text-slate-600 text-sm">
                  {t[b.addrKey as keyof typeof t]}
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-cyan-600" />
                  <span>{t[b.hoursKey as keyof typeof t]}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-cyan-600" />
              <span>{t.contactFormTitle}</span>
            </h3>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 bg-cyan-50 rounded-2xl border border-cyan-200 text-center space-y-3"
              >
                <CheckCircle2 className="w-12 h-12 text-cyan-600 mx-auto" />
                <p className="text-slate-900 font-bold text-lg">
                  {t.msgSentSuccess}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.nameField}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.phoneField}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.subjectField}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.messageField}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-cyan w-full py-3.5 text-sm font-bold justify-center rounded-xl"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.sendMsgBtn}</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
