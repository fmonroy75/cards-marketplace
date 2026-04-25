/** @type {import('tailwindcss').Config} */
export default {
  important: "#app", // Previene conflictos con Vuetify
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        premium: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          500: "#0ea5e9",
          900: "#0c4a6e",
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 5px rgba(14, 165, 233, 0.5)" },
          "50%": { boxShadow: "0 0 20px rgba(14, 165, 233, 0.8)" },
        },
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Previene reset de estilos de Vuetify
  },
};
