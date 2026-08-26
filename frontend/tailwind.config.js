/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: "#B95C38",
          dark: "#8F3D1F",
          light: "#D46E4B",
          50: "#FAF2EE",
          100: "#F5E2DA",
          200: "#EBC2B3",
          300: "#E09F87",
          500: "#B95C38",
          800: "#75331B",
        },
        cream: {
          DEFAULT: "#FCFAF7",
          dark: "#F3EFE9",
          light: "#FFFFFF",
        },
        indigo: {
          DEFAULT: "#1B2A4A",
          dark: "#0F192F",
          light: "#2B3D5E",
          900: "#0D1527",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F3D065",
          dark: "#A38018",
        },
        deepGreen: {
          DEFAULT: "#1E3A2F",
          light: "#2E4D40",
          dark: "#10231B",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}
