'use client';

import React, { useEffect } from 'react';
import { Navbar, DropZone, FileCard, FeaturesSection, QuickToolsSection } from '@/components';
import { useLanguageStore, useThemeStore, useConversionStore } from '@/store';
import { getTranslation } from '@/lib/translations';
import { motion } from 'framer-motion';

export default function Home() {
  const language = useLanguageStore((s) => s.language);
  const theme = useThemeStore((s) => s.theme);
  const isRTL = useLanguageStore((s) => s.isRTL);
  const files = useConversionStore((s) => s.files);

  const t = (key: string) => getTranslation(language, key);

  // Apply theme to document
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'light') {
      html.classList.add('light');
    } else {
      html.classList.remove('light');
    }
    html.dir = isRTL ? 'rtl' : 'ltr';
  }, [theme, isRTL]);

  return (
    <div
      className={`min-h-screen ${
        theme === 'dark'
          ? 'bg-dark-bg text-white'
          : 'bg-light-bg text-gray-900'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-black mb-4 leading-tight">
            <span>{t('hero.title')}</span>
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              {t('hero.subtitle')}
            </span>
          </h1>

          <p
            className={`text-lg md:text-xl mb-8 max-w-3xl mx-auto ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            {t('hero.description')}
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-lg hover:shadow-primary-500/50 transition">
              {t('hero.addFiles')}
            </button>
            <button
              className={`px-8 py-3 rounded-xl font-semibold border transition ${
                theme === 'dark'
                  ? 'border-dark-border hover:bg-dark-surface'
                  : 'border-light-border hover:bg-light-surface'
              }`}
            >
              {t('hero.exploreToos')}
            </button>
          </div>
        </motion.section>

        {/* Drop Zone */}
        <section className="mb-16">
          <DropZone />
        </section>

        {/* Files Grid */}
        {files.length > 0 && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-bold mb-6">
              {language === 'ar' ? 'الملفات المرفوعة' : 'Uploaded Files'} ({files.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {files.map((file) => (
                <FileCard key={file.id} file={file} />
              ))}
            </div>
          </motion.section>
        )}

        {/* Features Section */}
        <FeaturesSection />

        {/* Quick Tools Section */}
        <QuickToolsSection />

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className={`mt-20 p-12 rounded-2xl text-center ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-dark-surface to-dark-elevated border border-dark-border'
              : 'bg-gradient-to-r from-light-surface to-light-elevated border border-light-border'
          }`}
        >
          <h2 className="text-4xl font-bold mb-4">
            {language === 'ar' ? 'جاهز للبدء؟' : 'Ready to get started?'}
          </h2>
          <p
            className={`mb-8 text-lg ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            {language === 'ar'
              ? 'حول ملفاتك الآن بسهولة وسرعة'
              : 'Convert your files now with ease and speed'}
          </p>
          <button className="px-8 py-3 rounded-xl font-semibold bg-gradient-to-r from-primary-600 to-primary-500 text-white hover:shadow-lg hover:shadow-primary-500/50 transition">
            {t('hero.addFiles')}
          </button>
        </motion.section>
      </main>

      {/* Footer */}
      <footer
        className={`mt-20 py-12 border-t ${
          theme === 'dark'
            ? 'border-dark-border bg-dark-surface/50'
            : 'border-light-border bg-light-surface/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">ConvertX</h3>
              <p
                className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
              >
                {language === 'ar'
                  ? 'منصة التحويل والتحسين الشاملة'
                  : 'Your complete conversion platform'}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">
                {language === 'ar' ? 'المنتج' : 'Product'}
              </h4>
              <ul
                className={`space-y-2 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {t('nav.convert')}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {t('nav.enhance')}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {t('nav.tools')}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">
                {language === 'ar' ? 'الشركة' : 'Company'}
              </h4>
              <ul
                className={`space-y-2 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {language === 'ar' ? 'حول' : 'About'}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {language === 'ar' ? 'مدونة' : 'Blog'}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {language === 'ar' ? 'اتصل بنا' : 'Contact'}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">
                {language === 'ar' ? 'قانوني' : 'Legal'}
              </h4>
              <ul
                className={`space-y-2 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {language === 'ar' ? 'خصوصية' : 'Privacy'}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-500 transition">
                    {language === 'ar' ? 'شروط' : 'Terms'}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className={`border-t pt-8 ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'}`}
          >
            <p
              className={`text-center ${
                theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
              }`}
            >
              © 2026 ConvertX. {language === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
