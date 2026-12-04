/**
 * Centralized global theme configuration.
 * All website colors must flow from this file via CSS variables in globals.css.
 * Do not hardcode hex colors in components — use semantic Tailwind tokens instead.
 */

export const theme = {
  colors: {
    primary: "#F47B20",
    darkSaffron: "#C65A0A",
    secondaryOrange: "#FF9F43",
    lightOrange: "#FFF1E5",
    white: "#FFFFFF",
    cream: "#FFFAF4",
    primaryText: "#29231F",
    secondaryText: "#746B64",
    border: "#F0E2D5",
    success: "#238636",
    error: "#DC2626",
  },
  typography: {
    heading: "Playfair Display",
    body: "Inter",
    devanagari: "Noto Sans Devanagari",
  },
  radii: {
    card: "1rem",
    button: "0.75rem",
    input: "0.625rem",
  },
  shadows: {
    soft: "0 8px 30px rgba(41, 35, 31, 0.08)",
    card: "0 4px 20px rgba(244, 123, 32, 0.08)",
  },
} as const;

export type Theme = typeof theme;
export type ThemeColorKey = keyof typeof theme.colors;
