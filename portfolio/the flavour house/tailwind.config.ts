import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#B89B6A",
        "light-primary": "#735B30",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#B89B6A",
        "light-on-primary-container": "#47330B",
        "light-secondary": "#695D48",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#EFDDC3",
        "light-on-secondary-container": "#6E614C",
        "light-surface": "#FAF9FB",
        "light-surface-container-low": "#F5F3F6",
        "light-surface-container": "#EFEDF0",
        "light-on-surface": "#1B1C1E",
        "light-on-surface-variant": "#4D463B",
        "light-outline": "#7F7669",
        "light-outline-variant": "#D0C5B6",
        "dark-primary": "#E2C28E",
        "dark-on-primary": "#402D06",
        "dark-primary-container": "#B89B6A",
        "dark-on-primary-container": "#47330B",
        "dark-secondary": "#D5C4AB",
        "dark-on-secondary": "#392F1D",
        "dark-secondary-container": "#514532",
        "dark-on-secondary-container": "#C3B39A",
        "dark-error": "#FFB4AB",
        "dark-on-error": "#690005",
        "dark-background": "#121315",
        "dark-on-background": "#E3E2E4",
        "dark-surface": "#121315",
        "dark-surface-dim": "#121315",
        "dark-surface-bright": "#38393B",
        "dark-surface-container-lowest": "#0D0E10",
        "dark-surface-container-low": "#1B1C1E",
        "dark-surface-container": "#1F2022",
        "dark-surface-container-high": "#292A2C",
        "dark-on-surface": "#E3E2E4",
        "dark-on-surface-variant": "#D0C5B6",
        "dark-outline": "#998F82",
        "dark-outline-variant": "#4D463B",
        "dark-scrim": "#000000",
      },
      borderRadius: {
        none: "0px",
        sm: "2px",
        DEFAULT: "0px",
        md: "4px",
        lg: "8px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "48px",
      },
      fontFamily: {
        display: ['"Playfair"', "serif"],
        headline: ['"Playfair"', "serif"],
        title: ['"Poppins"', "sans-serif"],
        body: ['"Poppins"', "sans-serif"],
        label: ['"Poppins"', "sans-serif"],
        mono: ['"Spline Sans Mono"', "monospace"],
      },
      fontSize: {
        "display-lg": [
          "48px",
          { lineHeight: "54px", letterSpacing: "2.5px", fontWeight: "400" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "1.5px", fontWeight: "400" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "44px", letterSpacing: "2px", fontWeight: "400" },
        ],
        "headline-lg-mobile": [
          "26px",
          { lineHeight: "32px", letterSpacing: "1.2px", fontWeight: "400" },
        ],
        "headline-md": [
          "24px",
          { lineHeight: "32px", letterSpacing: "1.5px", fontWeight: "400" },
        ],
        "headline-sm": [
          "20px",
          { lineHeight: "28px", letterSpacing: "1px", fontWeight: "400" },
        ],
        "title-md": [
          "15px",
          { lineHeight: "22px", letterSpacing: "1.5px", fontWeight: "500" },
        ],
        "body-lg": [
          "16px",
          { lineHeight: "26px", letterSpacing: "0.2px", fontWeight: "300" },
        ],
        "body-md": [
          "14px",
          { lineHeight: "22px", letterSpacing: "0.2px", fontWeight: "300" },
        ],
        "body-sm": [
          "13px",
          { lineHeight: "20px", letterSpacing: "0.2px", fontWeight: "300" },
        ],
        "label-lg": [
          "12px",
          { lineHeight: "16px", letterSpacing: "2px", fontWeight: "500" },
        ],
        "label-sm": [
          "11px",
          { lineHeight: "16px", letterSpacing: "1.5px", fontWeight: "400" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "320ms",
        "surface-exit": "200ms",
      },
      transitionDelay: {
        "state-change": "0ms",
        "surface-enter": "0ms",
        "surface-exit": "0ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
