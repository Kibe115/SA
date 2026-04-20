/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        youthGreen: '#166534',
        youthYellow: '#facc15',
        youthCream: '#fefce8'
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0, 0, 0, 0.10)'
      }
    }
  },
  plugins: []
};
