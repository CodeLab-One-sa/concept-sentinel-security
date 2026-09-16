import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void:    "#0B0E18",
        steel:   "#111826",
        steel2:  "#1A2236",
        alarm:   "#BE1E1E",
        "alarm-dark": "#8B0000",
        "alarm-light": "#D42222",
        highlight: "#A8BAD4",
        muted:   "#6E7D96",
        border:  "rgba(168,186,212,0.10)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.2" } },
        "slide-up": { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        "pulse-alarm": { "0%,100%": { boxShadow: "0 0 0 0 rgba(190,30,30,0.4)" }, "50%": { boxShadow: "0 0 0 8px rgba(190,30,30,0)" } },
      },
      animation: {
        blink: "blink 1.8s ease-in-out infinite",
        "slide-up": "slide-up 0.5s ease-out both",
        "pulse-alarm": "pulse-alarm 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
