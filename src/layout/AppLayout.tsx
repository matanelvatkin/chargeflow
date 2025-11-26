import { FC, useState, useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "../styles/theme";
import { GlobalStyle } from "../styles/globalStyles";
import { Outlet, useNavigate } from "react-router-dom";
import { Header, LayoutContainer, NavButton, ThemeToggle, Title } from "./styles";
import { Theme, AppRoutes } from "../types/types";
import { useThemeStore } from "../store/themeStore";

const AppLayout: FC = () => {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const navigate = useNavigate();
  return (
    <ThemeProvider theme={theme === Theme.LIGHT ? lightTheme : darkTheme}>
      <GlobalStyle />
      <LayoutContainer>
        <Header>
          <Title>Todo Demo</Title>
          <div>
            <NavButton onClick={() => navigate(AppRoutes.Users)}>
              Users
            </NavButton>
            <ThemeToggle onClick={toggleTheme}>
              {theme === Theme.LIGHT ? "🌙" : "☀️"}
            </ThemeToggle>
          </div>
        </Header>
        <Outlet />
      </LayoutContainer>
    </ThemeProvider>
  );
};

export default AppLayout;