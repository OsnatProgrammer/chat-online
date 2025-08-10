import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import { chatService } from "../../services/chatService";
import { socket } from "../../utils/socket";
import { Message } from "../../services/types";
import * as S from "./ChatMessages.style";
import ChatMessageItem from "../ChatMessageItem/ChatMessageItem";

const ChatMessages = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessageContent, setNewMessageContent] = useState("");
  const [editingMessageId, setEditingMessageId] = useState<number | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [filters, setFilters] = useState({
    keyword: "",
    startDate: "",
    endDate: "",
  });

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  }, []);

  const onReceiveMessage = useCallback((message: Message) => {
    setMessages(prev => [...prev, message]);
  }, []);

  const onMessageEdited = useCallback((updatedMessage: Message) => {
    setMessages(prev =>
      prev.map(msg => (msg.id === updatedMessage.id ? { ...msg, ...updatedMessage } : msg))
    );
    if (user?.id === updatedMessage.user_id) {
      setEditingMessageId(null);
    }
  }, [user?.id]);

  const onMessageDeleted = useCallback((deletedMessageId: number) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === deletedMessageId ? { ...msg, deleted: true, content: "" } : msg
      )
    );
  }, []);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const msgs = await chatService.getMessages();
        setMessages(msgs);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };

    fetchMessages();

    socket.on("receiveMessage", onReceiveMessage);
    socket.on("messageEdited", onMessageEdited);
    socket.on("messageDeleted", onMessageDeleted);

    return () => {
      socket.off("receiveMessage", onReceiveMessage);
      socket.off("messageEdited", onMessageEdited);
      socket.off("messageDeleted", onMessageDeleted);
    };
  }, [onReceiveMessage, onMessageEdited, onMessageDeleted]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async () => {
    if (!newMessageContent.trim() || !user) return;
    try {
      await chatService.sendMessage(user.id, newMessageContent);
      setNewMessageContent("");
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  }, [newMessageContent, user]);

  const handleEditMessage = useCallback(async (messageId: number) => {
    if (!editedContent.trim()) return;
    try {
      await chatService.editMessage(messageId, editedContent);
      setEditingMessageId(null);
    } catch (err) {
      console.error("Error editing message:", err);
    }
  }, [editedContent]);

  const handleDeleteMessage = useCallback(async (messageId: number) => {
    try {
      await chatService.deleteMessage(messageId);
    } catch (err) {
      console.error("Error deleting message:", err);
    }
  }, []);

  const filteredMessages = useMemo(() => {
    return messages.filter(msg => {
      const keyword = filters.keyword.trim().toLowerCase();
      const keywordMatch = !keyword || (msg.content?.toLowerCase().includes(keyword));
      const messageDate = new Date(msg.created_at);
      const startDate = filters.startDate ? new Date(filters.startDate) : null;
      const endDate = filters.endDate ? new Date(filters.endDate) : null;

      const dateMatch =
        (!startDate || messageDate >= startDate) &&
        (!endDate || messageDate <= endDate);

      return keywordMatch && dateMatch;
    });
  }, [messages, filters]);

  return (
    <>
      <S.FilterContainer>
        <S.FilterInput
          type="text"
          placeholder="חפש הודעה..."
          name="keyword"
          value={filters.keyword}
          onChange={handleFilterChange}
        />
        <S.DateFilter>
          <S.FilterLabel>מתאריך</S.FilterLabel>
          <S.FilterInput
            type="datetime-local"
            name="startDate"
            value={filters.startDate}
            onChange={handleFilterChange}
          />
        </S.DateFilter>
        <S.DateFilter>
          <S.FilterLabel>עד תאריך</S.FilterLabel>
          <S.FilterInput
            type="datetime-local"
            name="endDate"
            value={filters.endDate}
            onChange={handleFilterChange}
          />
        </S.DateFilter>
      </S.FilterContainer>

      <S.MessagesContainer>
        {filteredMessages.map((msg) => (
          <ChatMessageItem
            key={msg.id}
            message={msg}
            isMine={user?.id === msg.user_id}
            onEdit={() => {
              setEditingMessageId(msg.id);
              setEditedContent(msg.content);
            }}
            onDelete={handleDeleteMessage}
            editingMessageId={editingMessageId}
            editedContent={editedContent}
            setEditedContent={setEditedContent}
            onSaveEdit={handleEditMessage}
          />
        ))}
        <div ref={messagesEndRef} />
      </S.MessagesContainer>

      <S.NewMessageSection>
        <S.MessageInput
          value={newMessageContent}
          onChange={e => setNewMessageContent(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="כתוב הודעה..."
        />
        <S.SendButton onClick={sendMessage}>שלח</S.SendButton>
      </S.NewMessageSection>
    </>
  );
};

export default ChatMessages;
