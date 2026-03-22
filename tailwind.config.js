/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#8930b0",
        "primary-dim": "#7c20a3",
        "surface-container-highest": "#ffdb3c",
        "surface-container-high": "#ffe16d",
        "surface-container": "#ffe792",
        "surface-container-low": "#fff0c2",
        "surface-container-lowest": "#ffffff",
        "background": "#fff6e0",
        "surface": "#fff6e0",
        "surface-bright": "#fff6e0",
        "surface-dim": "#f9d200",
        "surface-variant": "#ffdb3c",
        "on-background": "#382e00",
        "on-surface": "#382e00",
        "on-primary": "#ffedff",
        "on-primary-container": "#41005b",
        "on-primary-fixed": "#010002",
        "on-primary-fixed-variant": "#4f006d",
        "secondary": "#5b5b5b",
        "on-secondary": "#f3f3f3",
        "secondary-container": "#e2e2e2",
        "on-secondary-container": "#525252",
        "tertiary": "#6c5a00",
        "on-tertiary": "#fff2cd",
        "tertiary-container": "#ffd709",
        "on-tertiary-container": "#5b4b00",
        "error": "#b02500",
        "on-error": "#ffefec",
        "error-container": "#f95630",
        "on-error-container": "#520c00",
        "outline": "#8c7500",
        "outline-variant": "#cbab00",
      },
      fontFamily: {
        "headline": ["Epilogue"],
        "body": ["Space Grotesk"],
        "label": ["Space Grotesk"]
      },
      borderRadius: {
        "DEFAULT": "0rem",
        "lg": "0rem",
        "xl": "0rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
