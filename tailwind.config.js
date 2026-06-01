/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './print.html', './src/**/*.{js,html,css}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Archivo Black"', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        scribble: ['"Permanent Marker"', 'cursive'],
      },
      colors: {
        newsprint: '#f5f0e6',
        'accent-yellow': '#FFE600',
        'accent-red': '#FF2D2D',
        'accent-blue': '#00B4FF',
        'accent-lime': '#B8FF00',
      },
      boxShadow: {
        zine: '4px 4px 0 0 #000',
        'zine-lg': '6px 6px 0 0 #000',
      },
    },
  },
  plugins: [],
};
