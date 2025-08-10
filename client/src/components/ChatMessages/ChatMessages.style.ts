import styled from "styled-components";

export const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background-color: #f0f2f5;
  border-bottom: 1px solid #ddd;
  flex-wrap: wrap;
  flex-shrink: 0;
`;

export const FilterInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 20px;
  direction: rtl;
  font-size: 0.9em;
  &:focus {
    outline: none;
    border-color: #128c7e;
  }
`;

export const DateFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  direction: rtl;
`;

export const FilterLabel = styled.span`
  font-size: 0.9em;
  color: #555;
`;

export const MessagesContainer = styled.div`
  flex: 1;
  min-height: 0;
  padding: 15px;
  overflow-y: auto;
  background-color: #e5ddd5;
  display: flex;
  flex-direction: column;
`;

export const NewMessageSection = styled.div`
  flex: 0 0 auto;
  padding: 10px;
  border-top: 1px solid #ccc;
  display: flex;
  gap: 10px;
  background-color: #fff;
  flex-shrink: 0;
`;

export const MessageInput = styled.input`
  flex: 1;
  padding: 8px 12px;
  font-size: 1em;
  border: 1px solid #ccc;
  border-radius: 20px;
  outline: none;
  direction: rtl;
`;

export const SendButton = styled.button`
  background-color: #128c7e;
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
  &:hover {
    background-color: #075e54;
  }
`;