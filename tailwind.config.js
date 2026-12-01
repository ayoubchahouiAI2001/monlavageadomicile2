/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#F5A524',
        'primary-dark': '#B8750A',
        'primary-light': '#FFC861',
        accent: '#FFD98A',
        background: '#F5F3EE',
        surface: '#FFFFFF',
        ink: '#141518',
        muted: '#696C74',
        divider: '#E4E1DA',
        deep: '#0E0F11',
        graphite: '#1A1C20',
        'graphite-2': '#24272C',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Tajawal"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Amiri"', 'serif'],
        body: ['"Inter"', '"Tajawal"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Tajawal"', 'monospace'],
      },
      borderRadius: { '2.5xl': '1.25rem', '4xl': '2rem', '5xl': '2.5rem', '6xl': '3rem', '7xl': '4rem' },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
}
