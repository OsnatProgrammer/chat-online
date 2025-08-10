import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background-color: #f2f2f2;
`;

export const Form = styled.form`
  background-color: white;
  padding: 40px 30px;
  border-radius: 10px;
  box-shadow: 0 0 15px rgb(0 0 0 / 0.1);
  width: 320px;
  display: flex;
  flex-direction: column;
`;

export const Title = styled.h2`
  margin-bottom: 25px;
  text-align: center;
`;

export const Input = styled.input`
  margin-bottom: 15px;
  padding: 12px 10px;
  font-size: 16px;
  border-radius: 6px;
  border: 1px solid #ccc;
  outline: none;

  &:focus {
    border-color: #007bff;
  }
`;

export const Button = styled.button`
  padding: 12px;
  font-size: 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }
`;

export const LoginText = styled.div`
  margin-top: 15px;
  font-size: 14px;
  text-align: center;

  a {
    color: #007bff;
    text-decoration: underline;
    cursor: pointer;
  }
`;
