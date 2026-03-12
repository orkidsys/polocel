/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyberpunk: {
          pink: '#ff00ff',
          cyan: '#00ffff',
          purple: '#8b00ff',
          dark: '#0a0a0a',
          darker: '#050505',
        },
      },
      fontFamily: {
        cyberpunk: ['Orbitron', 'monospace'],
      },
    },
  },
  plugins: [],
};
