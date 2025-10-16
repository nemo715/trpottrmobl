/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#0099DB',
          cyan: '#00D4FF',
          dark: '#0077B3',
        },
        neutral: {
          white: '#FFFFFF',
          gray100: '#F7F7F7',
          gray200: '#E5E5E5',
          gray400: '#9CA3AF',
          gray600: '#4B5563',
          gray800: '#1F2937',
          black: '#000000',
        },
        accent: {
          gold: '#F4A261',
          green: '#2A9D8F',
          purple: '#6A4C93',
        },
        semantic: {
          error: '#EF4444',
          warning: '#F59E0B',
          success: '#10B981',
          info: '#3B82F6',
        }
      },
      fontFamily: {
        'space': ['SpaceMono_400Regular'],
      },
    },
  },
  plugins: [],
}
