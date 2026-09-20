import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: 'پشتیوان پۆست | Pshtiwan Post - Express Postal & Logistics',
  description: 'خزمەتگوزاری پۆست و لۆجستیکی خێرا لە کوردستان و عێراق. گەیاندنی بەستە و کەلوپەل بە دڵنیایی و خێرایی. خدمات البريد واللوجستيات السريعة في كوردستان والعراق.',
  keywords: 'پشتیوان پۆست, Pshtiwan Post, پۆستی کوردستان, کارگۆ هەولێر, توصيل اربيل سليمانية دهوك, logistics Iraq',
  authors: [{ name: 'Pshtiwan Post Team' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ckb" dir="rtl">
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
