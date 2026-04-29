/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#A31D45', // Deep Rose
        bg: '#050507', // Very dark for better contrast
        text: '#E5E5EA', // Off-white for better readability on dark
        'text-secondary': '#8E8E93',
        surface: 'rgba(255,255,255,0.05)',
      },
      borderRadius: {
        xl: '24px',
        '2xl': '28px',
        '3xl': '32px',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(17, 17, 26, 0.08)',
        lift: '0 20px 60px rgba(17, 17, 26, 0.10)',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'Inter',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"Noto Sans"',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
        ],
        display: [
          'Montserrat',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          'Inter',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"Noto Sans"',
        ],
      },
    },
  },
  plugins: [],
}

