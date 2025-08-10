import React from 'react';
import * as S from "./ChatMessageItem.style";
import { Message } from "../../services/types";

interface ChatMessageItemProps {
  message: Message;
  isMine: boolean;
  onEdit: (messageId: number) => void;
  onDelete: (messageId: number) => void;
  editingMessageId: number | null;
  editedContent: string;
  setEditedContent: (content: string) => void;
  onSaveEdit: (messageId: number) => void;
}

const timeFormatter = new Intl.DateTimeFormat('he-IL', {
  timeZone: 'Asia/Jerusalem',
  hour: '2-digit',
  minute: '2-digit',
  day: '2-digit',
  month: '2-digit',
  year: '2-digit'
});

const formatTime = (timestamp?: string | null) => {
  if (!timestamp) return null;

  const date = new Date(timestamp);
  if (isNaN(date.getTime())) {
    console.error("Invalid date string:", timestamp);
    return timestamp;
  }
  return timeFormatter.format(date);
};

const ChatMessageItem: React.FC<ChatMessageItemProps> = React.memo(
  ({
    message,
    isMine,
    onEdit,
    onDelete,
    editingMessageId,
    editedContent,
    setEditedContent,
    onSaveEdit,
  }) => {
    return (
      <S.MessageWrapper $isMine={isMine}>
        <S.MessageCard $isMine={isMine}>
          <S.MessageHeader $isMine={isMine}>
            {!message.deleted && isMine && (
              <S.Actions>
                <button onClick={() => onEdit(message.id)}>ערוך</button>
                <button onClick={() => onDelete(message.id)}>מחק</button>
              </S.Actions>
            )}
            <S.UsernameText $isMine={isMine}>
              {isMine ? "את/ה" : message.user_name || "מישהו"}
            </S.UsernameText>
          </S.MessageHeader>

          {message.deleted ? (
            <S.DeletedMessage>(הודעה נמחקה)</S.DeletedMessage>
          ) : editingMessageId === message.id ? (
            <S.EditInputWrapper>
              <input
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
              />
              <button onClick={() => onSaveEdit(message.id)}>שמור</button>
            </S.EditInputWrapper>
          ) : (
            <S.Text>{message.content}</S.Text>
          )}

          <S.MessageFooter $isMine={isMine}>
            <S.Timestamp>
              {formatTime(message.created_at)}
              {message.edited_at && <S.EditedMark> (נערכה)</S.EditedMark>}
            </S.Timestamp>
          </S.MessageFooter>
        </S.MessageCard>
      </S.MessageWrapper>
    );
  }
);

export default ChatMessageItem;
