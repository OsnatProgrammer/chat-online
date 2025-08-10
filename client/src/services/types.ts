export interface User {
  id: number;
  user_name: string;
  role: "user" | "admin";
  isOnline?: boolean;
  created_at?: string;
  last_active_at?: string | null;
}

export interface Message {
  id: number;
  user_id: number;
  content: string;
  created_at: string;
  edited_at?: string | null;
  deleted: boolean;
  user_name?: string;
}

export interface AuditLog {
  id: number;
  user_id: number;
  user_name: string;
  action: string;
  message_id?: number | null;
  message_content?: string | null;
  created_at: string;
}

export interface OnlineUser {
  userId: number;
  user_name: string;
}

export interface AuthTokenResponse {
  token: string;
}

export interface LoginCredentials {
  user_name: string;
  password: string;
}

export interface RegisterCredentials {
  user_name: string;
  password: string;
}

export interface JwtPayload {
  userId: number;
  role: string;
  user_name: string;
  exp: number;
  iat: number;
}