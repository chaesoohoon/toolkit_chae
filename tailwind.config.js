/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#07101C',
        panel: '#0C1726',
        card: '#111D2E',
        cyan: '#60A5FA',
        violet: '#A78BFA',
        lime: '#5EEAD4',
        mint: '#5EEAD4',
        muted: '#9AA9BC',
        danger: '#FDA4AF',
        success: '#6EE7B7',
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
        glow: '0 12px 32px rgba(2, 8, 23, 0.28)',
        violet: '0 16px 40px rgba(2, 8, 23, 0.32)',
      },
    },
  },
  plugins: [],
};
