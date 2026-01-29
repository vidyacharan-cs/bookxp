/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Lora', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        cream: '#fef9f3',
        'amber-50': '#fffbf0',
        'amber-100': '#fef3c7',
        'amber-200': '#fde68a',
        'amber-800': '#92400e',
        'amber-900': '#78350f',
      },
      spacing: {
        '128': '32rem',
      },
      borderRadius: {
        'lg': '0.5rem',
      },
    },
  },
  plugins: [],
};
