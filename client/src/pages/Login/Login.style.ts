import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f2f2f2;
`;

export const Form = styled.form`
  background-color: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  min-width: 300px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const Title = styled.h2`
  margin: 0;
  text-align: center;
`;

export const Input = styled.input`
  padding: 10px;
  font-size: 16px;
`;

export const Button = styled.button`
  padding: 10px;
  font-size: 16px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;

  &:hover {
    background-color: #0056b3;
  }
`;

export const RegisterText = styled.div`
  margin-top: 16px;
  text-align: center;
  font-size: 14px;

  a {
    color: blue;
    text-decoration: underline;
    cursor: pointer;
  }
`;

export const ErrorText = styled.p`
  color: #d9534f;
  text-align: center;
  margin: 0;
`;

export const ErrorContainer = styled.div`
  min-height: 20px; 
  text-align: center;
`;