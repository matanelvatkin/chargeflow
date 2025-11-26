import styled from "styled-components";

export const FilterContainer = styled.div`
  margin-bottom: 1rem;
`;

export const Label = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;
`;

export const ToggleButton = styled.button<{ $checked: boolean }>`
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 9999px;
  border: none;
  padding: 0;
  cursor: pointer;

  background-color: ${({ theme, $checked }) =>
    $checked ? theme.colors.accent : theme.colors.border};

  transition: background-color 0.2s ease, box-shadow 0.2s ease;
  box-shadow: ${({ $checked }) =>
    $checked ? "0 0 0 2px rgba(0, 0, 0, 0.1)" : "none"};

  display: flex;
  align-items: center;
`;

export const ToggleKnob = styled.span<{ $checked: boolean }>`
  position: absolute;
  height: 20px;
  width: 20px;
  border-radius: 9999px;
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);

  left: ${({ $checked }) => ($checked ? "22px" : "2px")};
  transition: left 0.2s ease;
`;

export const Text = styled.span`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;
