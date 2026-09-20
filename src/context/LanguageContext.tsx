'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, Direction } from '@/types';
import { ckb } from '@/locales/ckb';
import { bad } from '@/locales/bad';
import { ar } from '@/locales/ar';
import { en } from '@/locales/en';

type Translations = typeof ckb;

interface LanguageContextType {
  language: Language;
  direction: Direction;
  t: Translations;
  setLanguage: (lang: Language) => void;
}

const translations: Record<Language, Translations> = {
  ckb,
  bad,
  ar,
  en,
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ckb');

  useEffect(() => {
    const savedLang = localStorage.getItem('app_language') as Language;
    if (savedLang && ['ckb', 'bad', 'ar', 'en'].includes(savedLang)) {
      setLanguageState(savedLang);
    }
  }, []);

  const direction: Direction = language === 'en' ? 'ltr' : 'rtl';

  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = language === 'ckb' ? 'ckb' : language === 'bad' ? 'ku' : language;
  }, [language, direction]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = translations[language] || ckb;

  return (
    <LanguageContext.Provider value={{ language, direction, t, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
