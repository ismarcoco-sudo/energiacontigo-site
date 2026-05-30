import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        marino: "#042C53",
        "marino-light": "#0C447C",
        teal: "#1D9E75",
        "teal-dark": "#0F6E56",
        ambar: "#EF9F27",
        "ambar-dark": "#BA7517",
        crema: "#FAF7F2",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;
