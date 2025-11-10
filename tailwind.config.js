/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neonred: "#ff003c",
        neonblue: "#00b7ff",
        darktext: "#111111",
      },
      boxShadow: {
        neonred: "0 0 15px #ff003c",
        neonblue: "0 0 15px #00b7ff",
      },
    },
  },
  plugins: [],
};
