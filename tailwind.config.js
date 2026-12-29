/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        powder: '#eddcd2', linen: '#fff1e6', blush: '#fde2e4', petal: '#fad2e1',
        lightcyan: '#c5dedd', azure: '#dbe7e4', parchment: '#f0efeb',
        alice: '#d6e2e9', palesky: '#bcd4e6', powderblue: '#99c1de',
        ink: '#343434', muted: '#6b6b6b',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(52,52,52,.25)',
        card: '0 10px 35px -12px rgba(52,52,52,.18)',
      },
    },
  },
  plugins: [],
}
