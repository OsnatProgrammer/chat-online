import styled from "styled-components";

export const Sidebar = styled.div`
  width: 220px;
  background-color: #f1f1f1;
  padding: 15px;
  overflow-y: auto;
  border-left: 1px solid #ddd;

  @media (max-width: 768px) {
    width: 100%;
    border-left: none;
    border-bottom: 1px solid #ddd;
    overflow-y: hidden;
  }

  h3 {
    margin-bottom: 10px;
    font-size: 20px;
    @media (max-width: 768px) {
      font-size: 16px;
      text-align: center;
    }
  }

  ul {
    list-style: none;
    padding: 0;

    @media (max-width: 768px) {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      gap: 10px;
      padding-bottom: 15px;
      justify-content: flex-start;
      -webkit-overflow-scrolling: touch;
      &::-webkit-scrollbar {
        display: none;
      }
      -ms-overflow-style: none; 
      scrollbar-width: none; 
    }
  }
`;

export const UserItem = styled.li<{ $isOnline: boolean }>`
  display: flex;
  align-items: center;
  padding: 8px 0;
  color: ${({ $isOnline }) => ($isOnline ? "#333" : "#999")};
  font-weight: ${({ $isOnline }) => ($isOnline ? "bold" : "normal")};

  @media (max-width: 768px) {
    padding: 5px 10px;
    border-radius: 20px;
    background-color: ${({ $isOnline }) => ($isOnline ? "#e6f4e6" : "#f1f1f1")};
    flex-shrink: 0;
  }

  span {
    margin-left: 10px;
  }
`;

export const StatusIndicator = styled.div<{ $isOnline: boolean }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${({ $isOnline }) => ($isOnline ? "#4caf50" : "#ccc")};
`;
