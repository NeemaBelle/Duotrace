/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
      },
      screens: {
        // Height-based breakpoint for short viewports (landscape phones, short laptops)
        short: { raw: '(max-height: 640px)' },
      },
    },
  },
  plugins: [],
};
