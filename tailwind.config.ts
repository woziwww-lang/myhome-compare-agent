import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f7f8f5",
        surface: "#ffffff",
        ink: "#151b18",
        muted: "#66736c",
        line: "#dfe6df",
        brand: "#26735f",
        brandSoft: "#e8f4ef",
        accent: "#b66a00",
        warning: "#f59e0b",
        success: "#12805c",
        info: "#2563eb",
        risk: "#b42318"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(21, 27, 24, 0.07)",
        lift: "0 18px 50px rgba(21, 27, 24, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
