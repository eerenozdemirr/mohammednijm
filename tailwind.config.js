/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#f8f6f0',
        'black-custom': '#000000',
      },
      fontFamily: {
        'cardo': ['Cardo', 'serif'],
      },
    },
  },
  plugins: [],
}
