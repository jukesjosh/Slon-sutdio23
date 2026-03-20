export const theme = {
  colors: {
    "neon-blue": "var(--neon-blue)",
    "neon-cyan": "var(--neon-cyan)",
    "neon-violet": "var(--neon-violet)",
    "glass-white": "var(--glass-white)",
    "bg-primary": "var(--bg-primary)",
    "bg-secondary": "var(--bg-secondary)",
    "text-primary": "var(--text-primary)",
    "text-muted": "var(--text-muted)",
  },
  fontFamily: {
    sora: ["Sora", "sans-serif"],
    inter: ["Inter", "sans-serif"],
  },
  animation: {
    "glow-pulse": "glow-pulse 3s ease-in-out infinite",
    float: "float 6s ease-in-out infinite",
    "gradient-shift": "gradient-shift 8s ease infinite",
    "spin-slow": "spin 20s linear infinite",
  },
  keyframes: {
    "glow-pulse": {
      "0%, 100%": { opacity: "1", filter: "brightness(1)" },
      "50%": { opacity: "0.7", filter: "brightness(1.3)" },
    },
    float: {
      "0%, 100%": { transform: "translateY(0px)" },
      "50%": { transform: "translateY(-20px)" },
    },
    "gradient-shift": {
      "0%, 100%": { backgroundPosition: "0% 50%" },
      "50%": { backgroundPosition: "100% 50%" },
    },
  },
  backdropBlur: {
    xs: "2px",
  },
} as const;

export const neonGlows = {
  blue: "0 0 20px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.2)",
  cyan: "0 0 20px rgba(0, 255, 209, 0.5), 0 0 40px rgba(0, 255, 209, 0.2)",
  violet:
    "0 0 20px rgba(139, 92, 246, 0.5), 0 0 40px rgba(139, 92, 246, 0.2)",
} as const;

export const glassMorphism = {
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  backdropFilter: "blur(20px)",
} as const;
