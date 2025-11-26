import { DefaultTheme } from "styled-components";

export const lightTheme: DefaultTheme = {
  colors: {
    background: "#f5f5f7",
    surface: "#ffffff",
    accent: "#3b82f6",
    accentText: "#ffffff",
    textPrimary: "#111827",
    textSecondary: "#4b5563",
    border: "#e5e7eb",
    mutedBackground: "#f9fafb",
  },
  shadow: {
    soft: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
};

export const darkTheme: DefaultTheme = {
  colors: {
    background: "#030712",
    surface: "#020617",
    accent: "#3b82f6",
    accentText: "#ffffff",
    textPrimary: "#e5e7eb",
    textSecondary: "#9ca3af",
    border: "#1f2933",
    mutedBackground: "#020617",
  },
  shadow: {
    soft: "0 2px 6px rgba(0, 0, 0, 0.2)",
  },
};