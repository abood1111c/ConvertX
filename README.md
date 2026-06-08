# ConvertX - Universal Media Conversion & AI Enhancement Platform

![ConvertX](https://img.shields.io/badge/ConvertX-v1.0.0-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC)

**Convert anything. Enhance everything. Powered by AI.**

A next-generation, AI-augmented universal media conversion platform designed to handle video, audio, and image files with professional-grade output quality. Built entirely in the browser with zero installation required.

## ✨ Features

- 🎬 **1000+ Format Support** - Convert between all major video, audio, and image formats
- 🤖 **AI-Powered Enhancement** - Advanced quality improvement using artificial intelligence
- 🚀 **Blazing Fast** - GPU-accelerated processing for maximum speed
- 🔒 **Secure & Private** - Your files are protected and never shared
- 🌍 **Multi-Language** - Full Arabic and English support with RTL/LTR
- 🎨 **Dark & Light Theme** - Beautiful UI that adapts to your preference
- ⚡ **Real-time Progress** - Live conversion status with detailed analytics
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/convertx.git
cd convertx

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Visit http://localhost:3000
```

## 📦 Project Structure

```
convertx/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Home page
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── Navbar.tsx         # Navigation bar
│   │   ├── DropZone.tsx       # File upload zone
│   │   ├── FileCard.tsx       # File display card
│   │   ├── FeaturesSection.tsx # Features showcase
│   │   ├── QuickToolsSection.tsx # Tools grid
│   │   └── index.ts           # Components export
│   ├── store/
│   │   └── index.ts           # Zustand stores
│   └── lib/
│       └── translations.ts    # i18n translations
├── public/                    # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.mjs
```

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 4.0
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **i18n**: Custom translation system

### Build Tools
- **Bundler**: Next.js (Webpack)
- **CSS**: PostCSS + Tailwind
- **Package Manager**: npm

## 🎨 Design System

### Color Palette
- **Primary**: Deep Orange (#FF6D00)
- **Dark Background**: Royal Black (#0A0A0A)
- **Light Background**: White (#FFFFFF)
- **Border**: Graphite (#2A2A2A)
- **Text**: Off-White (#F5F5F5)

### Typography
- **Font**: Playpen Sans Arabic (via Google Fonts)
- **Sizes**: 12px - 56px (fluid scaling)

### Animations
- Smooth transitions on all interactive elements
- Spring-based animations for modals
- Continuous shimmer effects for loading states

## 🌐 Language Support

### Supported Languages
- **Arabic (عربي)** - RTL layout
- **English** - LTR layout

Switch languages using the globe icon in the navbar.

## 🎯 Available Tools

1. **Video Converter** - Convert between all video formats
2. **Audio Converter** - Extract and convert audio tracks
3. **Image Converter** - Convert and optimize images
4. **Video to GIF** - Create animated GIFs from videos
5. **Video to Audio** - Extract audio from videos
6. **Background Remover** - Remove backgrounds from images

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📱 Responsive Breakpoints

- Mobile: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+

## ⚙️ Configuration

### Environment Variables
Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_MAX_FILE_SIZE=5120
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t convertx .
docker run -p 3000:3000 convertx
```

## 📖 Documentation

- [API Documentation](./docs/API.md)
- [Component Guide](./docs/COMPONENTS.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 💬 Support

- 📧 Email: support@convertx.io
- 💬 Chat: [Discord Community](https://discord.gg/convertx)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/convertx/issues)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Lucide Icons](https://lucide.dev/)

---

**Made with ❤️ by the ConvertX Team**

*Convert anything. Enhance everything. Powered by AI.*
