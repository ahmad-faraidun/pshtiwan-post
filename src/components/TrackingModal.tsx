'use client';

import React, { useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { X, CheckCircle2, Clock, MapPin, Truck, PackageCheck, User, Phone, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackingCode: string;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({
  isOpen,
  onClose,
  trackingCode,
}) => {
  const { t, direction } = useLanguage();

  const code = trackingCode || 'PSP-88219';

  // Determine mock state based on tracking code
  const isDelivered = code.toUpperCase().includes('88219') || code.toUpperCase().includes('DELIVERED');

  useEffect(() => {
    if (isOpen && isDelivered) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00b4d8', '#00e5ff', '#38bdf8', '#0284c7'],
        });
      } catch (err) {
        // Fallback if canvas-confetti unavailable
      }
    }
  }, [isOpen, isDelivered]);

  if (!isOpen) return null;

  const timelineSteps = [
    {
      title: t.step1Title,
      location: t.step1Loc,
      time: '2026-09-20 08:30 AM',
      completed: true,
      active: false,
    },
    {
      title: t.step2Title,
      location: t.step2Loc,
      time: '2026-09-20 10:15 AM',
      completed: true,
      active: false,
    },
    {
      title: t.step3Title,
      location: t.step3Loc,
      time: '2026-09-20 01:45 PM',
      completed: isDelivered,
      active: !isDelivered,
    },
    {
      title: t.step4Title,
      location: t.step4Loc,
      time: isDelivered ? '2026-09-20 04:20 PM' : 'Est. Today 05:00 PM',
      completed: isDelivered,
      active: false,
    },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-cyan-100 max-h-[90vh] flex flex-col"
        >
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 p-6 text-white relative">
            <button
              onClick={onClose}
              className={`absolute ${direction === 'rtl' ? 'left-4' : 'right-4'} top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors`}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300">
                <PackageCheck className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{t.trackingModalTitle}</h3>
                <p className="text-xs text-cyan-300 font-mono flex items-center gap-2 mt-0.5">
                  <span>{t.trackingModalSub}</span>
                  <span className="font-bold text-white bg-cyan-900/60 px-2 py-0.5 rounded border border-cyan-500/40">
                    {code}
                  </span>
                </p>
              </div>
            </div>

            {/* Status Pill Badge */}
            <div className="mt-4 flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                isDelivered
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse'
              }`}>
                {isDelivered ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                <span>{isDelivered ? t.statusDelivered : t.statusInTransit}</span>
              </span>

              <span className="text-xs text-slate-300">
                {t.estDeliveryLabel} <strong className="text-white">2026-09-20 (Today)</strong>
              </span>
            </div>
          </div>

          {/* Modal Body / Info & Timeline */}
          <div className="p-6 overflow-y-auto space-y-6">

            {/* Summary Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs">
              <div>
                <span className="text-slate-400 block">{t.senderLabel}</span>
                <strong className="text-slate-800 font-semibold">Kurd Tech Store (Erbil)</strong>
              </div>
              <div>
                <span className="text-slate-400 block">{t.recipientLabel}</span>
                <strong className="text-slate-800 font-semibold">Ahmed S. (Sulaymaniyah)</strong>
              </div>
              <div>
                <span className="text-slate-400 block">{t.routeLabel}</span>
                <strong className="text-slate-800 font-semibold">Erbil ➔ Sulaymaniyah</strong>
              </div>
              <div>
                <span className="text-slate-400 block">{t.weightLabel}</span>
                <strong className="text-slate-800 font-semibold">2.5 KG (Express)</strong>
              </div>
            </div>

            {/* Steps Timeline */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Truck className="w-4 h-4 text-cyan-600" />
                <span>Tracking Timeline</span>
              </h4>

              <div className="relative pr-4 pl-4 space-y-6">
                {timelineSteps.map((step, idx) => (
                  <div key={idx} className="relative flex items-start gap-4">
                    {/* Vertical connecting line */}
                    {idx < timelineSteps.length - 1 && (
                      <div
                        className={`absolute ${direction === 'rtl' ? 'right-[15px]' : 'left-[15px]'} top-8 bottom-[-16px] w-[2px] ${
                          step.completed ? 'bg-cyan-500' : 'bg-slate-200'
                        }`}
                      />
                    )}

                    {/* Step Icon Indicator */}
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      step.completed
                        ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30'
                        : step.active
                        ? 'bg-cyan-600 text-white ring-4 ring-cyan-100 animate-pulse'
                        : 'bg-slate-200 text-slate-500'
                    }`}>
                      {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                      <div className="flex items-center justify-between">
                        <h5 className={`text-xs sm:text-sm font-bold ${step.completed || step.active ? 'text-slate-900' : 'text-slate-400'}`}>
                          {step.title}
                        </h5>
                        <span className="text-[11px] text-slate-400">{step.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-cyan-600" />
                        <span>{step.location}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Courier Driver Info */}
            <div className="bg-cyan-50/70 p-4 rounded-2xl border border-cyan-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-600 text-white flex items-center justify-center font-bold text-sm">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-cyan-800 font-medium block">Couried Assigned:</span>
                  <strong className="text-sm text-slate-900 font-bold">Dana Mohammed (Fleet #42)</strong>
                </div>
              </div>
              <a
                href="tel:07500000000"
                className="btn-cyan text-xs py-2 px-3.5 rounded-xl flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Courier</span>
              </a>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-200 text-slate-800 font-semibold text-sm hover:bg-slate-300 transition-colors"
            >
              {t.closeModal}
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
