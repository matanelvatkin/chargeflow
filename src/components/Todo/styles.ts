import styled from "styled-components";

export const TodoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 1rem;
  background-color: #f9f9f9;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const TodoTitle = styled.span`
  margin-left: 0.5rem;
  font-size: 1rem;
  color: #333;
`;

export const Checkbox = styled.input`
  cursor: pointer;
`;