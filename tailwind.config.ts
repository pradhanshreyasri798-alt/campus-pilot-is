import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090d18",
        panel: "#111827"
      }
    }
  },
  plugins: []
} satisfies Config;