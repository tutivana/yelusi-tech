/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F8FAFC",
          surface: "#FFFFFF",
          ink: "#0F172A",
          primary: "#2563EB",
          primaryHover: "#1D4ED8",
          accent: "#0EA5E9",
        },
      },
    },
  },
  plugins: [],
};
