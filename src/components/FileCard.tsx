'use client';

import React from 'react';
import { Trash2, Download, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { useLanguageStore, useThemeStore, useConversionStore } from '@/store';
import { getTranslation } from '@/lib/translations';
import { motion } from 'framer-motion';

interface FileCardProps {
  file: {
    id: string;
    name: string;
    type: string;
    size: number;
    status: 'ready' | 'processing' | 'completed' | 'error';
    progress: number;
    metadata: any;
  };
}

export const FileCard = ({ file }: FileCardProps) => {
  const language = useLanguageStore((s) => s.language);
  const theme = useThemeStore((s) => s.theme);
  const isRTL = useLanguageStore((s) => s.isRTL);
  const removeFile = useConversionStore((s) => s.removeFile);

  const t = (key: string) => getTranslation(language, key);

  const getFileIcon = (type: string) => {
    if (type.startsWith('video/')) return '🎬';
    if (type.startsWith('audio/')) return '🎵';
    if (type.startsWith('image/')) return '🖼️';
    return '📄';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getStatusIcon = () => {
    switch (file.status) {
      case 'processing':
        return <Loader size={20} className="animate-spin text-primary-500" />;
      case 'completed':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'error':
        return <AlertCircle size={20} className="text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`p-4 rounded-xl border ${
        theme === 'dark'
          ? 'bg-dark-surface border-dark-border'
          : 'bg-light-surface border-light-border'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="text-3xl">{getFileIcon(file.type)}</div>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{file.name}</p>
            <p
              className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {formatFileSize(file.size)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {getStatusIcon()}
          {file.status === 'ready' && (
            <button
              onClick={() => removeFile(file.id)}
              className={`p-2 rounded-lg transition ${
                theme === 'dark'
                  ? 'hover:bg-dark-elevated'
                  : 'hover:bg-light-elevated'
              }`}
            >
              <Trash2 size={18} className="text-red-500" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {file.status === 'processing' && (
        <div
          className={`w-full h-2 rounded-full overflow-hidden ${
            theme === 'dark' ? 'bg-dark-elevated' : 'bg-light-elevated'
          }`}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${file.progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-primary-600 to-primary-500"
          />
        </div>
      )}

      {/* Status Badge */}
      <div className="mt-3 flex items-center gap-2">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            file.status === 'ready'
              ? theme === 'dark'
                ? 'bg-blue-500/20 text-blue-300'
                : 'bg-blue-100 text-blue-700'
              : file.status === 'processing'
              ? theme === 'dark'
                ? 'bg-yellow-500/20 text-yellow-300'
                : 'bg-yellow-100 text-yellow-700'
              : file.status === 'completed'
              ? theme === 'dark'
                ? 'bg-green-500/20 text-green-300'
                : 'bg-green-100 text-green-700'
              : theme === 'dark'
              ? 'bg-red-500/20 text-red-300'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {file.status === 'ready' && 'Ready'}
          {file.status === 'processing' && `${file.progress}%`}
          {file.status === 'completed' && 'Completed'}
          {file.status === 'error' && 'Error'}
        </span>

        {file.status === 'completed' && (
          <button
            className={`ml-auto p-2 rounded-lg transition ${
              theme === 'dark'
                ? 'hover:bg-dark-elevated'
                : 'hover:bg-light-elevated'
            }`}
          >
            <Download size={18} className="text-primary-500" />
          </button>
        )}
      </div>
    </motion.div>
  );
};
