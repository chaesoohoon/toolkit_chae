/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0B0F19',
        panel: '#111827',
        card: '#151B2D',
        cyan: '#6EE7F9',
        violet: '#A78BFA',
        lime: '#D9FF5A',
        muted: '#94A3B8',
        danger: '#FB7185',
        success: '#34D399',
      },
      fontFamily: {
        sans: [
          'Pretendard',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        glow: '0 0 28px rgba(110, 231, 249, 0.16)',
        violet: '0 0 26px rgba(167, 139, 250, 0.14)',
      },
    },
  },
  plugins: [],
};
