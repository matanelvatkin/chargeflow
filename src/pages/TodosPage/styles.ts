import styled from "styled-components";

export const TodosPageContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
`;

export const TodosHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const TodosTitle = styled.h1`
  font-size: 1.75rem;
  font-weight: 700;
  margin: 0.25rem 0 0.75rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const TodosFilterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  label {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const TodosList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const TodoCard = styled.div<{ completed: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  background-color: ${({ theme, completed }) =>
    completed ? `${theme.colors.mutedBackground}cc` : theme.colors.mutedBackground};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: background-color 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    box-shadow: ${({ theme }) => theme.shadow.soft};
  }

  ${({ completed }) =>
    completed &&
    `
    text-decoration: line-through;
    opacity: 0.6;
  `}
`;

export const TodoCheckbox = styled.input.attrs({ type: "checkbox" })`
  cursor: pointer;
`;

export const TodoTitle = styled.span`
  flex: 1;
  font-size: 0.98rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;