/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        argo: {
          navy: '#DCEEF7',
          deep: '#F7FBFF',
          teal: '#4A9EAA',
          cyan: '#3F91A0',
          yellow: '#B98D16',
          white: '#102A43',
          muted: '#557086',
          green: '#2F9B72',
          rose: '#C75C75',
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
