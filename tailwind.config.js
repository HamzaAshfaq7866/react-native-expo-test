/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./src/app.tsx",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/pages/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    fontFamily: {
      sans: ["InterRegular", "System"],
    },
    extend: {
      fontFamily: {
        inter: ["InterRegular"],
        "inter-medium": ["InterMedium"],
        "inter-semi": ["InterSemi"],
        "inter-bold": ["InterBold"],
      },
      colors: {
        "orange-600": "#e46400",
        "orange-500": "#FF6B35",

        "gray-300": "#9e9ea0",
        "gray-400": "#626264",
        "gray-500": "#4e4e50",
        "gray-900": "#131315",

        black: "#000000",
        white: "#ffffff",
      },
    },
  },
  plugins: [],
};
