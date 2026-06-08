export const translations = {
  ar: {
    nav: {
      dashboard: 'لوحة التحكم',
      convert: 'تحويل',
      enhance: 'تحسين',
      tools: 'أدوات',
      pricing: 'الأسعار',
      help: 'مساعدة',
      signIn: 'تسجيل الدخول',
      signUp: 'إنشاء حساب',
    },
    hero: {
      title: 'حول أي شيء.',
      subtitle: 'حسن كل شيء.',
      description: 'حول الفيديو والصوت والصور وغير ذلك بين أكثر من 1000+ صيغة. مدعوم بالذكاء الاصطناعي لجودة لا تُضاهى.',
      addFiles: '+ إضافة ملفات',
      exploreToos: 'استكشف الأدوات',
    },
    dropzone: {
      title: 'اسحب وأفلت الملفات هنا',
      subtitle: 'أو انقر للاستعراض',
      supported: 'يدعم: الفيديو والصوت والصور وغير ذلك بأكثر من 1000 صيغة',
    },
    fileCard: {
      analysis: 'تحليل الملف',
      metadata: 'البيانات الوصفية',
      format: 'الصيغة',
      size: 'الحجم',
      duration: 'المدة',
      resolution: 'الدقة',
      codec: 'الترميز',
      bitrate: 'معدل البت',
    },
    conversion: {
      title: 'حول إلى',
      quality: 'الجودة',
      settings: 'الإعدادات',
      convert: 'حول الآن',
      converted: 'تم التحويل بنجاح',
    },
    enhancement: {
      aiUpscaling: 'تحسين الدقة بالذكاء الاصطناعي',
      noiseRemoval: 'إزالة الضوضاء',
      colorGrading: 'معالجة الألوان',
      stabilization: 'استقرار الفيديو',
      enhance: 'تحسين',
    },
    tools: {
      videoConverter: 'محول الفيديو',
      audioConverter: 'محول الصوت',
      imageConverter: 'محول الصور',
      videoToAudio: 'استخراج الصوت من الفيديو',
      videoToGif: 'إنشاء صورة متحركة من الفيديو',
      backgroundRemove: 'إزالة الخلفية',
    },
    common: {
      language: 'اللغة',
      theme: 'المظهر',
      dark: 'مظلم',
      light: 'فاتح',
      download: 'تحميل',
      delete: 'حذف',
      cancel: 'إلغاء',
      save: 'حفظ',
      close: 'إغلاق',
      loading: 'جاري التحميل...',
      error: 'خطأ',
      success: 'نجح',
      warning: 'تحذير',
    },
  },
  en: {
    nav: {
      dashboard: 'Dashboard',
      convert: 'Convert',
      enhance: 'Enhance',
      tools: 'Tools',
      pricing: 'Pricing',
      help: 'Help',
      signIn: 'Sign In',
      signUp: 'Sign Up',
    },
    hero: {
      title: 'Convert anything.',
      subtitle: 'Enhance everything.',
      description: 'Convert videos, audio, images and more between 1000+ formats. Powered by AI for unstoppable quality.',
      addFiles: '+ Add Files',
      exploreToos: 'Explore Tools',
    },
    dropzone: {
      title: 'Drag & drop files here',
      subtitle: 'or click to browse',
      supported: 'Supports: Video, Audio, Image and more than 1000+ formats',
    },
    fileCard: {
      analysis: 'File Analysis',
      metadata: 'Metadata',
      format: 'Format',
      size: 'Size',
      duration: 'Duration',
      resolution: 'Resolution',
      codec: 'Codec',
      bitrate: 'Bitrate',
    },
    conversion: {
      title: 'Convert to',
      quality: 'Quality',
      settings: 'Settings',
      convert: 'Convert Now',
      converted: 'Converted successfully',
    },
    enhancement: {
      aiUpscaling: 'AI Upscaling',
      noiseRemoval: 'Noise Removal',
      colorGrading: 'Color Grading',
      stabilization: 'Video Stabilization',
      enhance: 'Enhance',
    },
    tools: {
      videoConverter: 'Video Converter',
      audioConverter: 'Audio Converter',
      imageConverter: 'Image Converter',
      videoToAudio: 'Extract Audio from Video',
      videoToGif: 'Create GIF from Video',
      backgroundRemove: 'Background Remover',
    },
    common: {
      language: 'Language',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      download: 'Download',
      delete: 'Delete',
      cancel: 'Cancel',
      save: 'Save',
      close: 'Close',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      warning: 'Warning',
    },
  },
};

export const getTranslation = (lang: 'ar' | 'en', key: string) => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};
