/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bisque: "#FFE4C4",
        beige: "#F5F5DC",
        blanch: "#FFEBCD",
        lavanda: "#E6E6FA",
        coral: "#F08080",
        thistle: "#D8BFD8",
        mistheryrose: "#FFE4E1",
        rojo: "#B22222",
        lavanda1: "#575799",
        lavanda2: "#9D9DCC",
        lavanda3: "#D3D3FF",
        almendra: "#E0C3A9",
      },
    },
  },
  plugins: [],
}
