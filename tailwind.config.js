/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'bg-dark': '#05060c',
        'bg-panel': 'rgba(255, 255, 255, 0.04)',
        'glass-stroke': 'rgba(255, 255, 255, 0.12)',
        'neon-cyan': '#39e0ff',
        'neon-pink': '#ff67e7',
        'neon-purple': '#7c3aed',
        'muted': '#9ca3af',
      },
      boxShadow: {
        glass: '0 20px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)',
        glow: '0 0 25px rgba(57, 224, 255, 0.35), 0 0 35px rgba(255,103,231,0.25)',
      },
      backgroundImage: {
        'grid': 'linear-gradient(transparent 95%, rgba(255,255,255,0.04) 100%), linear-gradient(90deg, transparent 95%, rgba(255,255,255,0.04) 100%)',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};

