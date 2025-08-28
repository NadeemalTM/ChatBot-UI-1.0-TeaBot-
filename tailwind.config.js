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
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      colors: {
        tea: {
          dark: '#0f0f0f', // Dark background
          darker: '#1a1a1a', // Slightly lighter dark
          light: '#2a2a2a', // Light dark for cards
          green: {
            DEFAULT: '#106549ff', // Primary green
            light: '#08c290ff', // Light green
            dark: '#02b205ff', // Dark green
          },
          text: {
            primary: '#ffffff', // White text
            secondary: '#d1d5db', // Light gray text
            muted: '#9ca3af', // Muted text
          },
          border: {
            DEFAULT: '#084e07ff', // Default border
            light: '#ffffffff', // Light border
          },
        },
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translatey(0px)' },
          '50%': { transform: 'translatey(-10px)' },
          '100%': { transform: 'translatey(0px)' },
        },
      },
    },
  },
  plugins: [],
}
