'use client';

import React, { useState } from 'react';
import { Upload, Cloud } from 'lucide-react';
import { useLanguageStore, useThemeStore, useConversionStore } from '@/store';
import { getTranslation } from '@/lib/translations';
import { motion } from 'framer-motion';

export const DropZone = () => {
  const [dragActive, setDragActive] = useState(false);
  const language = useLanguageStore((s) => s.language);
  const theme = useThemeStore((s) => s.theme);
  const isRTL = useLanguageStore((s) => s.isRTL);
  const addFile = useConversionStore((s) => s.addFile);

  const t = (key: string) => getTranslation(language, key);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        addFile({
          id: `${Date.now()}-${i}`,
          name: file.name,
          type: file.type,
          size: file.size,
          status: 'ready',
          progress: 0,
          metadata: {
            lastModified: file.lastModified,
          },
        });
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        addFile({
          id: `${Date.now()}-${i}`,
          name: file.name,
          type: file.type,
          size: file.size,
          status: 'ready',
          progress: 0,
          metadata: {
            lastModified: file.lastModified,
          },
        });
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`relative p-12 rounded-2xl border-2 border-dashed transition-all ${
        dragActive
          ? theme === 'dark'
            ? 'border-primary-500 bg-primary-500/10'
            : 'border-primary-600 bg-primary-600/10'
          : theme === 'dark'
          ? 'border-dark-border bg-dark-surface hover:border-primary-500/50'
          : 'border-light-border bg-light-surface hover:border-primary-600/50'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <input
        type="file"
        multiple
        onChange={handleFileInput}
        className="hidden"
        id="file-input"
        accept=".mp4,.mkv,.avi,.mov,.wmv,.flv,.webm,.ogv,.mp3,.wav,.flac,.aac,.ogg,.opus,.m4a,.jpg,.jpeg,.png,.webp,.avif,.heic,.gif,.bmp,.tiff,.svg,.pdf"
      />

      <label htmlFor="file-input" className="cursor-pointer">
        <div className="text-center">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mb-4"
          >
            <Cloud
              size={56}
              className={
                dragActive
                  ? theme === 'dark'
                    ? 'text-primary-500'
                    : 'text-primary-600'
                  : 'text-primary-700/50'
              }
            />
          </motion.div>

          <h3 className="text-xl font-bold mb-2">{t('dropzone.title')}</h3>
          <p
            className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}
          >
            {t('dropzone.subtitle')}
          </p>
          <p
            className={`mt-4 text-sm ${
              theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
            }`}
          >
            {t('dropzone.supported')}
          </p>
        </div>
      </label>

      {/* Cloud Import Buttons */}
      <div className="flex justify-center gap-4 mt-8 flex-wrap">
        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
          theme === 'dark'
            ? 'bg-dark-elevated hover:bg-dark-border'
            : 'bg-light-elevated hover:bg-light-border'
        }`}>
          <Cloud size={18} />
          Google Drive
        </button>
        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
          theme === 'dark'
            ? 'bg-dark-elevated hover:bg-dark-border'
            : 'bg-light-elevated hover:bg-light-border'
        }`}>
          <Cloud size={18} />
          Dropbox
        </button>
        <button className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
          theme === 'dark'
            ? 'bg-dark-elevated hover:bg-dark-border'
            : 'bg-light-elevated hover:bg-light-border'
        }`}>
          <Cloud size={18} />
          OneDrive
        </button>
      </div>
    </motion.div>
  );
};
