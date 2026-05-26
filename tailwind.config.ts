import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Switzer', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Sentient', 'ui-serif', 'Georgia', 'serif'],
        'logo': ['Sentient', 'serif'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "#0a0a0a",
        foreground: "#f5f4f0",
        ink: {
          DEFAULT: "#f5f4f0",
          soft: "#b0aea7",
          mute: "#6e6c66",
        },
        surface: {
          DEFAULT: "#0a0a0a",
          soft: "#131313",
          elev: "#1a1a1a",
        },
        hairline: {
          DEFAULT: "rgba(245,244,240,0.10)",
          strong: "rgba(245,244,240,0.20)",
        },
        primary: {
          DEFAULT: "#141413",
          foreground: "#f5f4f0",
        },
        secondary: {
          DEFAULT: "#E6E4DD",
          foreground: "#141413",
        },
        accent: {
          DEFAULT: "#f5b417",
          foreground: "#0a0a0a",
        },
        highlight: {
          DEFAULT: "#f5b417",
          foreground: "#0a0a0a",
          hi: "#ffc54d",
        },
        muted: {
          DEFAULT: "#828179",
          foreground: "#FAFAF8",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#141413",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
