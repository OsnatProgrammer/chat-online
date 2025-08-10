import styled from "styled-components";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  direction: rtl;
  font-family: Arial, sans-serif;
  overflow: hidden;
  position: relative; 
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  font-size: 24px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
`;

export const LogoutButton = styled.button`
  background: none;
  border: 1px solid #dc3545;
  color: #dc3545;
  padding: 5px 10px;
  font-size: 16px; 
  cursor: pointer;
  border-radius: 5px;
  transition: background-color 0.2s ease;
  &:hover {
    background-color: #dc3545;
    color: white;
  }
`;

export const MainContent = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden;
  min-height: 0;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const ChatArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
`;

export const AdminButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 15px 25px;
  border-radius: 50px;
  cursor: pointer;
  font-size: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  &:hover {
    background-color: #0056b3;
  }
  position: absolute;
  bottom: 20px;
  right: 20px;

  @media (max-width: 768px) {
    position: static;
    width: 100%; 
    border-radius: 0; 
    padding: 10px;
  }
`;
