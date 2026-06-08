'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguageStore, useThemeStore } from '@/store';
import { getTranslation } from '@/lib/translations';
import { Sun, Moon, Globe } from 'lucide-react';

export const Navbar = () => {
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const isRTL = useLanguageStore((s) => s.isRTL);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = (key: string) => getTranslation(language, key);

  return (
    <nav
      className={`fixed w-full top-0 z-50 ${
        theme === 'dark'
          ? 'bg-dark-bg/80 border-b border-dark-border'
          : 'bg-light-bg/80 border-b border-light-border'
      } backdrop-blur-md`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-black">X</span>
            </div>
            <span className="hidden sm:inline bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
              ConvertX
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/convert"
              className={`${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-primary-500'
                  : 'text-gray-600 hover:text-primary-600'
              } transition`}
            >
              {t('nav.convert')}
            </Link>
            <Link
              href="/enhance"
              className={`${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-primary-500'
                  : 'text-gray-600 hover:text-primary-600'
              } transition`}
            >
              {t('nav.enhance')}
            </Link>
            <Link
              href="/tools"
              className={`${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-primary-500'
                  : 'text-gray-600 hover:text-primary-600'
              } transition`}
            >
              {t('nav.tools')}
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className={`p-2 rounded-lg transition ${
                theme === 'dark'
                  ? 'bg-dark-surface hover:bg-dark-elevated'
                  : 'bg-light-surface hover:bg-light-elevated'
              }`}
              title={t('common.language')}
            >
              <Globe size={18} />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-lg transition ${
                theme === 'dark'
                  ? 'bg-dark-surface hover:bg-dark-elevated'
                  : 'bg-light-surface hover:bg-light-elevated'
              }`}
              title={t('common.theme')}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Sign In */}
            <button
              className={`px-4 py-2 rounded-lg font-medium transition ${
                theme === 'dark'
                  ? 'bg-primary-700 hover:bg-primary-600 text-white'
                  : 'bg-primary-600 hover:bg-primary-700 text-white'
              }`}
            >
              {t('nav.signIn')}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
