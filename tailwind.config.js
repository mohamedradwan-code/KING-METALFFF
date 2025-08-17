/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Rajdhani"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        metal: "0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)"
      },
      backgroundImage: {
        steel: "linear-gradient(135deg,#2a2a2a 0%,#1f1f1f 40%,#2d2d2d 60%,#151515 100%), radial-gradient(circle at 20% 20%,rgba(255,255,255,0.08),transparent 40%), radial-gradient(circle at 80% 80%,rgba(255,255,255,0.06),transparent 40%)",
        steelPanel: "repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 6px), linear-gradient(180deg, #2b2b2b 0%, #181818 100%)",
        steelShine: "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.15) 40%, transparent 60%)",
        gold: "linear-gradient(135deg,#f6e27a 0%,#d4af37 40%,#b8860b 60%,#f0c36a 100%)"
      }
    },
  },
  plugins: [],
}
