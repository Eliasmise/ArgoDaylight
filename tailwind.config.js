/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        argo: {
          navy: '#071B3A',
          deep: '#020817',
          teal: '#43858C',
          cyan: '#83D4E0',
          yellow: '#F3EA2A',
          white: '#F8FAFC',
          muted: '#9CB6C1',
          green: '#70F2B6',
          rose: '#FF6B9A',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        signal: '0 0 36px rgba(131, 212, 224, 0.22)',
        yellow: '0 0 36px rgba(243, 234, 42, 0.32)',
      },
      backgroundImage: {
        'radial-signal':
          'radial-gradient(circle at 20% 20%, rgba(131,212,224,0.16), transparent 28%), radial-gradient(circle at 80% 10%, rgba(243,234,42,0.13), transparent 24%), radial-gradient(circle at 55% 80%, rgba(67,133,140,0.18), transparent 30%)',
      },
    },
  },
  plugins: [],
};
