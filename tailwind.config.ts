import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette officielle Solutech (extraite de solutech-two.vercel.app)
        primary: "#004AC6",
        "primary-light": "#0053DB",
        "primary-dark": "#003AAA",
        navy: "#001E5E",
        secondary: "#405E92",
        tertiary: "#943700",
        background: "#F7F9FB",
        surface: "#FFFFFF",
        "surface-dim": "#EEF1F6",
        ink: "#191C1E",
        muted: "#5B6270",
        outline: "#737686",
        "outline-variant": "#C3C6D7",
        "on-primary": "#FFFFFF",
        // legacy aliases kept for existing components mid-migration
        paper: "#F7F9FB",
        "paper-dim": "#EEF1F6",
        line: "#C3C6D7",
        accent: "#0053DB",
        "accent-dark": "#003AAA",
        "on-accent": "#FFFFFF",
        "on-ink": "#F7F9FB",
      },
      borderRadius: {
        DEFAULT: "12px",
        sm: "8px",
        xl: "20px",
        "2xl": "28px",
        "3xl": "36px",
        full: "9999px",
      },
      spacing: {
        "container-max": "1280px",
        "stack-lg": "32px",
        "margin-mobile": "16px",
        "section-padding": "112px",
        "stack-sm": "8px",
        "stack-md": "16px",
        gutter: "24px",
      },
      maxWidth: {
        "container-max": "1280px",
      },
      fontFamily: {
        display: ["var(--font-archivo)"],
        sans: ["var(--font-inter)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(145deg, #001E5E 0%, #003AAA 45%, #0053DB 100%)",
        "gradient-primary": "linear-gradient(135deg, #0053DB 0%, #004AC6 100%)",
        "gradient-radial": "radial-gradient(circle, var(--tw-gradient-stops))",
      },
      boxShadow: {
        glow: "0 8px 30px -6px rgba(0, 74, 198, 0.45)",
        "glow-lg": "0 20px 60px -12px rgba(0, 74, 198, 0.55)",
        glass: "0 8px 32px rgba(0, 30, 94, 0.12)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-24px) translateX(10px)" },
        },
        "float-alt": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(20px) translateX(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        blob: {
          "0%, 100%": { borderRadius: "60% 40% 30% 70%/60% 30% 70% 40%" },
          "50%": { borderRadius: "30% 60% 70% 40%/50% 60% 30% 60%" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-alt": "float-alt 9s ease-in-out infinite",
        "float-slow": "float-slow 5s ease-in-out infinite",
        "spin-slow": "spin-slow 18s linear infinite",
        blob: "blob 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
