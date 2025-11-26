import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body, #root {
    margin: 0;
    padding: 0;
    min-height: 100%;
  }

  html {
    scrollbar-gutter: stable;
  }

  body {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.textPrimary};
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  * {
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) =>
      `${theme.colors.accent} ${theme.colors.background}`};
  }

  *::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  *::-webkit-scrollbar-track {
    background: transparent;
  }

  *::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.colors.accent}33;
    border-radius: 9999px;
    border: 2px solid transparent;
  }

  *:hover::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.colors.accent}88;
  }
`;
