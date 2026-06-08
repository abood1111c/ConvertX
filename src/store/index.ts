import { create } from 'zustand';

interface LanguageStore {
  language: 'ar' | 'en';
  setLanguage: (lang: 'ar' | 'en') => void;
  isRTL: boolean;
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: 'ar',
  setLanguage: (lang) => set({ language: lang, isRTL: lang === 'ar' }),
  isRTL: true,
}));

interface ThemeStore {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: 'dark',
  setTheme: (theme) => set({ theme }),
}));

interface File {
  id: string;
  name: string;
  type: string;
  size: number;
  status: 'ready' | 'processing' | 'completed' | 'error';
  progress: number;
  metadata: any;
}

interface ConversionStore {
  files: File[];
  addFile: (file: File) => void;
  updateFile: (id: string, updates: Partial<File>) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
}

export const useConversionStore = create<ConversionStore>((set) => ({
  files: [],
  addFile: (file) => set((state) => ({ files: [...state.files, file] })),
  updateFile: (id, updates) =>
    set((state) => ({
      files: state.files.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    })),
  removeFile: (id) =>
    set((state) => ({ files: state.files.filter((f) => f.id !== id) })),
  clearFiles: () => set({ files: [] }),
}));
