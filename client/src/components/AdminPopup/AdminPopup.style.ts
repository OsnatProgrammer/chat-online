import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1001;
`;

export const PopupContainer = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  width: 90%;
  max-width: 900px;
  min-height: 90%;
  max-height: 90%;
  overflow-y: auto; 
  position: relative;
  direction: rtl;
  display: flex;
  flex-direction: column;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  left: 10px;
  background: none;
  border: none;
  font-size: 32px;
  cursor: pointer;
  color: #555;
`;

export const Title = styled.h2`
  text-align: center;
  margin-top: 0;
`;

export const FilterContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
  justify-content: center;
`;

export const FilterInput = styled.input`
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 5px;
  direction: rtl;
  font-size: 16px;
  box-sizing: border-box;
  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

export const DateFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  direction: rtl;
`;

export const FilterLabel = styled.span`
  font-size: 16px; 
  color: #555;
`;

export const LogTableWrapper = styled.div`
  flex-grow: 1;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 5px;
`;

export const LogTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  th,
  td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: right;
    white-space: nowrap;
  }
  th {
    background-color: #f2f2f2;
    position: sticky;
    top: 0;
    z-index: 1;
  }
`;

export const LogEntry = styled.tr`
  &:nth-child(even) {
    background-color: #f9f9f9;
  }
`;

export const Loading = styled.p`
  text-align: center;
  font-size: 20px; 
`;

export const ErrorMessage = styled.p`
  color: red;
  text-align: center;
`;
