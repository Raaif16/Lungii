/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors — Pure Indigo Heritage palette
        indigo: '#1a3a52',         // Primary accent (deep navy)
        'indigo-light': '#2d5a6f', // Hover states, secondary emphasis
        'indigo-dark': '#0f1f2e',  // Maximum contrast text
        cream: '#faf7f2',          // Primary background (warm off-white)
        'text-black': '#1a1a1a',   // Body text (warm near-black)
        'text-muted': '#78746f',   // Secondary text (warm taupe)
        gold: '#c9a961',           // Rare accents, premium highlights
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],  // Distinctive editorial feel
        body: ['Source Sans 3', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        'none': '0px',
        'xs': '2px',
        'sm': '4px',
        'DEFAULT': '4px',
        'md': '6px',
        'lg': '8px',
      },
    },
  },
  plugins: [],
}
