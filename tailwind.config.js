/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",        // ✅ for layout.js and pages
    "./Components/**/*.{js,ts,jsx,tsx}", // ✅ for your custom components
    "./src/**/*.{js,ts,jsx,tsx}",        // ✅ optional src/ structure
  ],
  theme: {
    extend: {
      animation: {
        aurora: "aurora 6s ease-in-out infinite",
        shine: "shine 2s linear infinite",
        gradientMove: "gradientMove 3s ease infinite",
      },
      keyframes: {
        aurora: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "0.4" },
          "50%": { transform: "translateY(-20px) rotate(10deg)", opacity: "0.6" },
          "100%": { transform: "translateY(0) rotate(0deg)", opacity: "0.4" },
        },
        shine: {
          "100%": { backgroundPosition: "200% center" },
        },
        gradientMove: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      colors: {
        "glass-white": "rgba(255, 255, 255, 0.6)",
        "glass-black": "rgba(0, 0, 0, 0.5)",
        "highlight": "#c084fc", // violet-400
      },
      fontFamily: {
        mono: ["Fira Code", "monospace"],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('tailwind-scrollbar-hide')

  ],
}
