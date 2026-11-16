/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core brand
        navy:      '#04285C',
        brand:     '#1F6FEB',
        softblue:  '#EAF1FB',
        ink:       '#1B2A41',
        muted:     '#5B6B82',
        star:      '#F5B301',
        // Pharma greens
        pharma:         '#00A064',
        'pharma-dark':  '#00703C',
        'pharma-light': '#E6F7F1',
        // Dark mode surfaces
        'dark-bg':      '#0D1117',
        'dark-surface': '#161B22',
        'dark-card':    '#1C2333',
        'dark-border':  '#30363D',
        'dark-muted':   '#8B949E',
      },
      backgroundImage: {
        'pharma-gradient':    'linear-gradient(135deg, #04285C 0%, #083D77 45%, #00703C 100%)',
        'dark-gradient':      'linear-gradient(135deg, #0D1117 0%, #0d2137 50%, #0d2a1a 100%)',
        'dark-card-gradient': 'linear-gradient(145deg, #1C2333 0%, #161B22 100%)',
        'section-gradient':   'linear-gradient(180deg, #EAF1FB 0%, #E6F7F1 100%)',
      },
      animation: {
        'marquee':     'marquee 30s linear infinite',
        'marquee-rev': 'marquee-rev 30s linear infinite',
        'float':       'float 6s ease-in-out infinite',
        'glow-pulse':  'glow-pulse 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rev': {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-15px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,160,100,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(0,160,100,0.6)' },
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
