import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      background: string;
      surface: string;
      accent: string;
      accentText: string;
      textPrimary: string;
      textSecondary: string;
      border: string;
      mutedBackground: string;
    };
    shadow: {
      soft: string;
    };
  }
}