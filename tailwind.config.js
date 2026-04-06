/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#0a0a0a',
          white: '#fafafa',
          gray: '#f2f1ee',
          gray2: '#e8e6e1',
          gray3: '#b0ada6',
          green: '#2d6a4f',
          'green-light': '#e8f5ee',
        },
      },
    },
  },
  plugins: [],
}
