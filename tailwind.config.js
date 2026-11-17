/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        admin: {
          DEFAULT: '#009788',
          dark: '#007a6e',
          sidebar: '#134e4a',
          sidebarDeep: '#042f2e',
          light: '#33ab9f',
        },
      },
    },
  },
  plugins: [],
};
