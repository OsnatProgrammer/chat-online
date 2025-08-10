import { useEffect, useState, useMemo, useCallback } from "react";
import { socket } from "../../utils/socket";
import { OnlineUser, User } from "../../services/types";
import { usersService } from "../../services/usersService";
import * as S from "./OnlineUsers.style";
import { useAuth } from "../../context/AuthContext";

const OnlineUsers = () => {
  const { isAuthenticated } = useAuth();
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [onlineUserIds, setOnlineUserIds] = useState<Set<number>>(new Set());

  const handleOnlineUsers = useCallback((users: OnlineUser[]) => {
    setOnlineUserIds(new Set(users.map(u => u.userId)));
  }, []);

  const handleUserConnected = useCallback((user: OnlineUser) => {
    setOnlineUserIds(prev => new Set(prev).add(user.userId));
  }, []);

  const handleUserDisconnected = useCallback((user: OnlineUser) => {
    setOnlineUserIds(prev => {
      const newSet = new Set(prev);
      newSet.delete(user.userId);
      return newSet;
    });
  }, []);

  const handleDisconnect = useCallback(() => {
    setOnlineUserIds(new Set());
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setOnlineUserIds(new Set());
      setAllUsers([]);
      return;
    }

    let isMounted = true;

    (async () => {
      try {
        const users = await usersService.getAllUsers();
        if (isMounted) setAllUsers(users);
      } catch (error) {
        console.error("Failed to fetch all users:", error);
      }
    })();

    socket.on("onlineUsers", handleOnlineUsers);
    socket.on("userConnected", handleUserConnected);
    socket.on("userDisconnected", handleUserDisconnected);
    socket.on("disconnect", handleDisconnect);

    socket.emit("getOnlineUsers");

    return () => {
      isMounted = false;
      socket.off("onlineUsers", handleOnlineUsers);
      socket.off("userConnected", handleUserConnected);
      socket.off("userDisconnected", handleUserDisconnected);
      socket.off("disconnect", handleDisconnect);
    };
  }, [
    isAuthenticated,
    handleOnlineUsers,
    handleUserConnected,
    handleUserDisconnected,
    handleDisconnect,
  ]);

  const memoizedUsersList = useMemo(() => {
    return allUsers.map(user => {
      const isOnline = onlineUserIds.has(user.id);
      return (
        <S.UserItem key={user.id} $isOnline={isOnline}>
          <S.StatusIndicator $isOnline={isOnline} />
          <span style={{padding:"4px"}}>{user.user_name}</span>
        </S.UserItem>
      );
    });
  }, [allUsers, onlineUserIds]);

  return (
    <S.Sidebar>
      <h3>משתמשים מחוברים</h3>
      <ul>{memoizedUsersList}</ul>
    </S.Sidebar>
  );
};

export default OnlineUsers;
