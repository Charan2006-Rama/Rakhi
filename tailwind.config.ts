import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Custom Raksha Bandhan Luxury Palette
        burgundy: {
          950: "#1A050A",
          900: "#2B0B14",
          800: "#461220",
          700: "#6B1D32",
          600: "#8C2642",
          500: "#B03054",
          400: "#D4436A",
        },
        crimson: {
          900: "#3D0610",
          800: "#5E0A1A",
          700: "#850E25",
          600: "#B31332",
          500: "#E61940",
          400: "#FF335C",
        },
        gold: {
          900: "#4D3B00",
          800: "#7A5E00",
          700: "#A88200",
          600: "#D6A600",
          500: "#F5C518",
          400: "#FFD84D",
          300: "#FFE480",
          200: "#FFF0B3",
          100: "#FFF9E6",
        },
        champagne: {
          50: "#FDFBF7",
          100: "#FAF6EE",
          200: "#F4ECDD",
          300: "#EADDC3",
          400: "#DDC8A4",
          500: "#CEB284",
        },
        roseGold: {
          100: "#FCEEEB",
          200: "#F9DED8",
          300: "#F2BDB3",
          400: "#E89B8E",
          500: "#D9796B",
        },
        charcoal: {
          950: "#090A0F",
          900: "#0F1117",
          800: "#171A24",
          700: "#232736",
          600: "#34394E",
        },
        sister1: {
          accent: "#D4436A",
          bg: "#1A050A",
          glow: "rgba(212, 67, 106, 0.4)",
          border: "rgba(212, 67, 106, 0.3)",
        },
        sister2: {
          accent: "#F5C518",
          bg: "#140D07",
          glow: "rgba(245, 197, 24, 0.4)",
          border: "rgba(245, 197, 24, 0.3)",
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        "gold-glow": "0 0 25px rgba(245, 197, 24, 0.35)",
        "burgundy-glow": "0 0 30px rgba(212, 67, 106, 0.35)",
        "card-luxury": "0 10px 30px -5px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(255, 215, 0, 0.15)",
      }
    },
  },
  plugins: [],
};
export default config;
