/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#FBF8F1',
        mutedPaper: '#F3EFE4',
        ink: '#18181B',
        secondaryInk: '#52525B',
        mint: '#B8F26B',
        coral: '#FF6B4A',
        cobalt: '#3B5BFF',
        sunny: '#FFD84D',
      },
      boxShadow: {
        zine: '4px 4px 0px #18181B',
        'zine-sm': '2px 2px 0px #18181B',
      },
    },
  },
  plugins: [],
};
