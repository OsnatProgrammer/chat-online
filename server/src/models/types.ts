  export interface User {
    id: number;
    user_name: string;
    password: string;
    role: "user" | "admin";
    created_at: Date;
    last_active_at?: Date | null;
  }

  export interface Message {
    id: number;
    user_id: number;
    content: string;
    created_at: Date;
    edited_at?: Date | null;
    deleted: boolean;
  }

  export interface AuditLog {
    id: number;
    user_id: number;
    action: string;
    message_id?: number | null;
    created_at: Date;
  }
