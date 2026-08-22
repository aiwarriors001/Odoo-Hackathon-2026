/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        odoo: {
          dark: '#121214',
          surface: '#1E1E24',
          surfaceHover: '#262630',
          border: '#2E2E38',
          borderLight: '#3D3D4B',
          purple: '#714B67',
          purpleLight: '#875A7B',
          purpleDark: '#5E3E55',
          pink: '#E91E63',
          teal: '#008784',
          green: '#28A745',
          yellow: '#FFC107',
          red: '#DC3545',
          blue: '#17A2B8'
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
