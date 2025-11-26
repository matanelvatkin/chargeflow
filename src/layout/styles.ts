import styled from "styled-components";

export const LayoutContainer = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  min-height: 100vh;
  padding: 2rem;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

export const Title = styled.h1`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const ThemeToggle = styled.button`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.accentText};
  border: none;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent}cc;
  }
`;

export const NavButton = styled.button`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 9999px;
  padding: 0.4rem 0.9rem;
  margin-right: 1rem;
  cursor: pointer;

  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textPrimary};

  transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.1s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.mutedBackground};
    box-shadow: ${({ theme }) => theme.shadow.soft};
  }

  &:active {
    transform: scale(0.97);
  }
`;
