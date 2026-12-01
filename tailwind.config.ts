import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Core Pale Sage Ivory (#E5E8CE) & Muted Forest Sage (#789575) Brand System
        sage: {
          50: "#F6F7EE",
          100: "#E5E8CE", // Pale Sage Ivory (Main Background)
          200: "#D5DAC0",
          300: "#B8C4AA",
          400: "#96AC92",
          500: "#789575", // Muted Forest Sage (Primary Brand Accent)
          600: "#5C7859", // Accessible Forest Sage for buttons/icons
          700: "#476045", // Deep Forest Sage
          800: "#334731",
          900: "#212E20",
          950: "#141D13",
        },
        brand: {
          50: "#F4F6EA",
          100: "#E5E8CE", // Pale Sage Ivory
          200: "#D2D8B7",
          300: "#B4C2A5",
          400: "#94AC90",
          500: "#789575", // Muted Forest Sage
          600: "#5B7758", // High-contrast Sage for white-text CTAs
          700: "#465F44",
          800: "#344832",
          900: "#212E20",
          950: "#141D13",
        },
        // Warm moss-tinted neutrals so surfaces harmonize with #E5E8CE
        slate: {
          50: "#F6F7EE",
          100: "#ECEFD8",
          200: "#D5DBC1",
          300: "#BCC5A6",
          400: "#89947C",
          500: "#63705A",
          600: "#485442",
          700: "#354030",
          800: "#242D20",
          900: "#192117",
          950: "#10160E",
        },
        navy: {
          800: "#2B3B29",
          900: "#1E2B1D",
          950: "#131C12",
        },
        accent: {
          cyan: "#789575", // Muted Forest Sage
          teal: "#5E7B5B",
          purple: "#476045",
          amber: "#C5893B", // Warm Botanical Amber/Ochre
        },
      },
      fontFamily: {
        sans: ["'Google Sans'", "var(--font-sans)", "'Product Sans'", "system-ui", "-apple-system", "sans-serif"],
        heading: ["var(--font-heading)", "'Montserrat'", "'Google Sans'", "sans-serif"],
        montserrat: ["var(--font-heading)", "'Montserrat'", "sans-serif"],
        google: ["'Google Sans'", "'Product Sans'", "sans-serif"],
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "gradient-x": "gradientX 8s ease infinite",
        "marquee": "marquee 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
