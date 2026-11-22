/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        repo: {
          blue: '#087cc1',
          'blue-hover': '#076ba6',
          'blue-light': '#e8f4fc',
          navy: '#102b50',
          dark: '#172b43',
          gray: '#718096',
          'gray-light': '#f1f5f9',
          border: '#e2e8f0',
          accent: '#9adfff'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      }
    },
  },
  plugins: [],
}
