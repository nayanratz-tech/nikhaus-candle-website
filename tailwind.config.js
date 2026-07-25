/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./shop.html",
    "./our-story.html",
    "./checkout.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#735c00",
        "primary-container": "#d4af37", // Champagne Gold
        "primary-fixed": "#ffe088",
        "primary-fixed-dim": "#e9c349",
        "on-primary-fixed-variant": "#574500",
        "on-primary-fixed": "#241a00",
        
        secondary: "#5f5e5e",
        "secondary-container": "#e4e2e1",
        "secondary-fixed": "#e4e2e1",
        "secondary-fixed-dim": "#c8c6c5",
        
        tertiary: "#5f5e5a",
        "tertiary-container": "#b5b3ae",
        "tertiary-fixed": "#e5e2dc",
        "tertiary-fixed-dim": "#c9c6c1",
        
        background: "#fdf9ee", // Soft Ivory
        surface: "#fdf9ee",
        "surface-bright": "#fdf9ee",
        "surface-dim": "#dedacf",
        "surface-tint": "#735c00",
        "surface-variant": "#e6e2d7",
        
        "on-background": "#1c1c15", // Deep Charcoal
        "on-surface": "#1c1c15",
        "on-surface-variant": "#4d4635",
        "on-primary": "#ffffff",
        "on-secondary": "#ffffff",
        "on-tertiary": "#ffffff",
        
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f7f3e8", // Warm Cream
        "surface-container": "#f2eee3",
        "surface-container-high": "#ece8dd",
        "surface-container-highest": "#e6e2d7",
        
        "inverse-surface": "#323129",
        "inverse-on-surface": "#f5f0e5",
        "inverse-primary": "#e9c349",
        
        outline: "#7f7663",
        "outline-variant": "#d0c5af",
        
        error: "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a",
      },
      borderRadius: {
        DEFAULT: "4px", // roundness: ROUND_FOUR
        lg: "8px",
        xl: "12px",
        full: "9999px",
      },
      spacing: {
        gutter: "24px",
        "container-max": "1440px",
        "margin-desktop": "64px",
        "margin-mobile": "20px",
        unit: "8px",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        headline: ["Playfair Display", "serif"],
        body: ["Manrope", "sans-serif"],
        label: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
}
