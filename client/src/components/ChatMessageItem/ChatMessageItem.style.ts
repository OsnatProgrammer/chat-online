import styled from "styled-components";

export const MessageWrapper = styled.div<{ $isMine: boolean }>`
  display: flex;
  justify-content: ${({ $isMine }) => ($isMine ? "flex-end" : "flex-start")};
  margin-bottom: 10px;
`;

export const MessageCard = styled.div<{ $isMine: boolean }>`
  background-color: ${({ $isMine }) => ($isMine ? "#dcf8c6" : "#fff")};
  padding: 8px 12px;
  border-radius: 12px;
  max-width: 60%;
  direction: ltr;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

export const MessageHeader = styled.div<{ $isMine: boolean }>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 5px;
  margin-bottom: 5px;
  width: 100%;
`;

export const UsernameText = styled.span<{ $isMine: boolean }>`
  font-weight: bold;
  font-size: 0.9em;
  color: ${({ $isMine }) => ($isMine ? "green" : "blue")};
  text-align: right;
`;

export const Text = styled.p`
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
  text-align: right;
`;

export const MessageFooter = styled.div<{ $isMine: boolean }>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 5px;
  width: 100%;
`;

export const Timestamp = styled.span`
  font-size: 0.7em;
  color: #888;
  direction: ltr;
  white-space: nowrap;
`;

export const EditedMark = styled.span`
  font-style: italic;
  color: #555;
  margin-right: 5px;
`;

export const DeletedMessage = styled.p`
  font-style: italic;
  color: #888;
  margin: 0;
  text-align: right;
`;

export const Actions = styled.div`
  display: flex;
  gap: 5px;

  button {
    background: none;
    border: none;
    color: #007bff;
    cursor: pointer;
    font-size: 0.9em;
    padding: 0;
    &:hover {
      text-decoration: underline;
    }
  }
`;

export const EditInputWrapper = styled.div`
  display: flex;
  gap: 8px;
  width: 100%;
  input {
    flex: 1;
    padding: 6px 8px;
    font-size: 1em;
    border: 1px solid #ccc;
    border-radius: 20px;
    direction: rtl;
  }
  button {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 20px;
    cursor: pointer;
    font-size: 0.9em;
  }
`;