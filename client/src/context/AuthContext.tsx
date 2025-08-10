import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { jwtDecode } from "jwt-decode";
import { User, JwtPayload } from "../services/types";
import { socket } from "../utils/socket";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((newToken: string) => {
    localStorage.setItem("token", newToken);
    try {
      const decoded = jwtDecode<JwtPayload>(newToken);
      setUser({ id: decoded.userId, role: decoded.role as "user" | "admin", user_name: decoded.user_name || "Guest" });
    } catch (error) {
      console.error("Failed to decode token on login:", error);
      logout();
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
    socket.disconnect(); 
  }, []);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      try {
        const decoded = jwtDecode<JwtPayload>(storedToken);
        if (decoded.exp && decoded.exp * 1000 < Date.now()) {
          logout();
          return;
        }
        setUser({ id: decoded.userId, role: decoded.role as "user" | "admin", user_name: decoded.user_name || "Guest" });
      } catch (err) {
        console.error("Error decoding token:", err);
        logout();
      }
    }
  }, [logout]);

  useEffect(() => {
    if (user) {
      socket.auth = { token: localStorage.getItem('token') };
      socket.connect();
      console.log('Socket connected for user:', user.user_name);
    } else {
      socket.disconnect();
    }
  }, [user]);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};