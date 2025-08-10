import { apiFetch } from "./api";
import { Message } from "./types";

export const chatService = {
  async getMessages(): Promise<Message[]> {
    return apiFetch<Message[]>(`/api/messages`);
  },

  async sendMessage(user_id: number, content: string): Promise<Message> {
    return apiFetch<Message>(`/api/messages`, {
      method: "POST",
      body: { user_id, content },
    });
  },

  async editMessage(messageId: number, content: string): Promise<void> {
    return apiFetch<void>(`/api/messages/${messageId}`, {
      method: "PUT",
      body: { content },
    });
  },

  async deleteMessage(messageId: number): Promise<void> {
    return apiFetch<void>(`/api/messages/${messageId}`, {
      method: "DELETE",
    });
  },
};