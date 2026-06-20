/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        aether: {
          black: '#0A0A0A',
          cyan: '#7DD3FC',
          violet: '#A78BFA',
          ink: '#111318',
          mist: '#EAF8FF',
        },
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 48px rgba(125, 211, 252, 0.28)',
        violetGlow: '0 0 42px rgba(167, 139, 250, 0.24)',
      },
      backgroundImage: {
        'radial-grid':
          'radial-gradient(circle at 50% 0%, rgba(125, 211, 252, 0.16), transparent 34%), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
