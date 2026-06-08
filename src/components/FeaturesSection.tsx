'use client';

import React from 'react';
import { Film, Music, Image, Zap, Lock, Cpu } from 'lucide-react';
import { useLanguageStore, useThemeStore } from '@/store';
import { getTranslation } from '@/lib/translations';
import { motion } from 'framer-motion';

export const FeaturesSection = () => {
  const language = useLanguageStore((s) => s.language);
  const theme = useThemeStore((s) => s.theme);
  const isRTL = useLanguageStore((s) => s.isRTL);

  const t = (key: string) => getTranslation(language, key);

  const features = [
    {
      icon: Film,
      title: language === 'ar' ? '1000+ صيغ مدعومة' : '1000+ Formats',
      description: language === 'ar' 
        ? 'ادعم جميع صيغ الفيديو والصوت والصور الرئيسية'
        : 'Support all major video, audio, and image formats',
    },
    {
      icon: Zap,
      title: language === 'ar' ? 'مدعوم بالذكاء الاصطناعي' : 'AI Powered',
      description: language === 'ar'
        ? 'تحسين جودة متقدم باستخدام الذكاء الاصطناعي'
        : 'Advanced quality enhancement with AI',
    },
    {
      icon: Lock,
      title: language === 'ar' ? 'آمن وخاص' : 'Secure & Private',
      description: language === 'ar'
        ? 'ملفاتك محمية وآمنة طوال الوقت'
        : 'Your files are safe and secure',
    },
    {
      icon: Cpu,
      title: language === 'ar' ? 'معالجة سريعة' : 'Blazing Fast',
      description: language === 'ar'
        ? 'معالجة GPU متسارعة للسرعة القصوى'
        : 'GPU accelerated processing for speed',
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="py-20"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">
          {language === 'ar' ? 'المميزات' : 'Features'}
        </h2>
        <p
          className={`text-lg ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          {language === 'ar'
            ? 'كل ما تحتاجه في منصة واحدة'
            : 'Everything you need in one platform'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`p-6 rounded-xl border transition hover:border-primary-500 ${
              theme === 'dark'
                ? 'bg-dark-surface border-dark-border'
                : 'bg-light-surface border-light-border'
            }`}
          >
            <feature.icon
              size={40}
              className="mb-4 text-primary-500"
            />
            <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
            <p
              className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
            >
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
