export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#F9F7F6',
          surface: '#FFFFFF',
          'surface-hover': '#FBFAF9',
          border: '#E6E0DD',
          primary: '#3E3E3E',
          muted: '#7A7A7A',
          accent: '#00796B',
          'accent-hover': '#00695C',
          'accent-text': '#ffffff',
        },
        bg: '#F9F7F6',
        surface: '#FFFFFF',
        'surface-hover': '#FBFAF9',
        accent: '#00796B',
        'accent-hover': '#00695C',
      },
      fontFamily: {
        sans: ['Lora', 'sans-serif'],
        display: ['Bodoni Moda', 'sans-serif'],
      },
      borderRadius: {
        theme: '16px',
      },
    },
  },
  plugins: [],
};