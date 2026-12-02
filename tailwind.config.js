import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0c0a1d",
        card: "#16132b",
        "card-light": "#1e1a38",
        primary: "#6c5dd3",
        success: "#4ade80",
        danger: "#f87171",
        text: {
          main: "#f3f4f6",
          muted: "#9ca3af",
        }
      }
    },
  },
  plugins: [],
};
