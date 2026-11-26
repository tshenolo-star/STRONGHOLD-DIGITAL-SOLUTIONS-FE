import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 700: "#12326B", 800: "#0A2250", 900: "#071A3D" },
        teal: { 100: "#DDF4F3", 500: "#0FA9A6", 600: "#0B8F8D", 700: "#08716F" },
        amber: { 500: "#F6A23A" },
        mist: "#F3F7F9",
        line: "#DCE6EA",
      },
      fontFamily: {
        display: ["Segoe UI", "system-ui", "-apple-system", "Roboto", "Helvetica", "Arial", "sans-serif"],
        body: ["Segoe UI", "system-ui", "-apple-system", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
