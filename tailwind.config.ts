import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base backgrounds
        bg: {
          base: "#090A0F",
          elevated: "#12131A",
          overlay: "#1A1B24",
          subtle: "#0D0E15",
        },
        // Brand accents
        accent: {
          green: "#00E676",
          "green-dim": "#00C853",
          "green-glow": "rgba(0,230,118,0.15)",
          red: "#FF3D00",
          "red-dim": "#DD2C00",
          "red-glow": "rgba(255,61,0,0.15)",
          purple: "#7000FF",
          "purple-dim": "#5500CC",
          "purple-glow": "rgba(112,0,255,0.15)",
        },
        // Neutral scale (dark-first)
        border: {
          DEFAULT: "rgba(255,255,255,0.06)",
          subtle: "rgba(255,255,255,0.04)",
          strong: "rgba(255,255,255,0.12)",
        },
        text: {
          primary: "#F0F2F5",
          secondary: "#8B8FA8",
          muted: "#4A4D5E",
          inverse: "#090A0F",
        },
        // shadcn/ui compat (mapped to our tokens)
        background: "var(--bg-base)",
        foreground: "var(--text-primary)",
        primary: {
          DEFAULT: "var(--accent-green)",
          foreground: "var(--bg-base)",
        },
        secondary: {
          DEFAULT: "var(--bg-elevated)",
          foreground: "var(--text-primary)",
        },
        muted: {
          DEFAULT: "var(--bg-overlay)",
          foreground: "var(--text-secondary)",
        },
        destructive: {
          DEFAULT: "var(--accent-red)",
          foreground: "var(--text-primary)",
        },
        card: {
          DEFAULT: "var(--bg-elevated)",
          foreground: "var(--text-primary)",
        },
        popover: {
          DEFAULT: "var(--bg-overlay)",
          foreground: "var(--text-primary)",
        },
        input: "rgba(255,255,255,0.06)",
        ring: "var(--accent-green)",
      },

      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },

      borderRadius: {
        "4xl": "2rem",
      },

      boxShadow: {
        "glow-green": "0 0 20px rgba(0,230,118,0.25), 0 0 60px rgba(0,230,118,0.08)",
        "glow-green-sm": "0 0 8px rgba(0,230,118,0.3)",
        "glow-red": "0 0 20px rgba(255,61,0,0.25), 0 0 60px rgba(255,61,0,0.08)",
        "glow-purple": "0 0 20px rgba(112,0,255,0.25), 0 0 60px rgba(112,0,255,0.08)",
        "card": "0 1px 3px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.6)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.8)",
        "glass": "inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 3px rgba(0,0,0,0.5)",
      },

      backgroundImage: {
        "grid-dark": "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        "noise": "url('/images/noise.png')",
        "hero-radial": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,230,118,0.08), transparent)",
        "card-gradient": "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
      },

      backgroundSize: {
        "grid": "40px 40px",
      },

      animation: {
        "ticker": "ticker 30s linear infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease-out",
        "shimmer": "shimmer 2s linear infinite",
      },

      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },

      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};

export default config;
