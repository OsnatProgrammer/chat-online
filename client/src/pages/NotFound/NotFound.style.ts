import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  background-color: #f0f2f5;
  color: #333;
  font-family: Arial, sans-serif;
`;

export const Title = styled.h1`
  font-size: 40px;
  color: #d9534f;
  margin-bottom: 40px;
`;

export const StyledLink = styled(Link)`
  font-size: 16px;
  color: #fff;
  background-color: #007bff;
  padding: 12px 24px;
  border-radius: 5px;
  text-decoration: none;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #0056b3;
  }
`;
