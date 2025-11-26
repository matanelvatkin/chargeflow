import styled from "styled-components";

export const UserContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border: 1px solid #ccc;
  border-radius: 12px;
  width: 220px;
  background-color: #ffffff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s, background-color 0.3s;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 12px rgba(0, 0, 0, 0.2);
    background-color: #f0f8ff;
  }
`;

export const UserName = styled.h2`
  font-size: 1.4rem;
  color: #333;
  margin: 0.5rem 0;
`;

export const UserDetails = styled.p`
  font-size: 1rem;
  color: #666;
  margin: 0.5rem 0;
`;

export const ShowButton = styled.button`
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  color: white;
  background-color: #007bff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;