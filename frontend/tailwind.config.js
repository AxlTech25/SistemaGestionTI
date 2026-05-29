/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8f6",
          100: "#d4eee9",
          500: "#1f9d8a",
          600: "#167c71",
          700: "#135f58",
        },
      },
    },
  },
  plugins: [],
};
