import { useAuth } from "../../context/AuthContext";
import ChatMessages from "../../components/ChatMessages/ChatMessages";
import OnlineUsers from "../../components/OnlineUsers/OnlineUsers";
import * as S from "./UserPage";
import AdminPopup from "../../components/AdminPopup/AdminPopup";
import { useState } from "react";

const UsersPage = () => {
  const { user, logout } = useAuth();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const handleOpenPopup = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <S.PageWrapper>
      <S.Header>
        שלום {user?.user_name},
        <S.LogoutButton onClick={handleLogout}>התנתק</S.LogoutButton>
      </S.Header>
      <S.MainContent>
        <OnlineUsers />
        <S.ChatArea>
          <ChatMessages />
        </S.ChatArea>
      </S.MainContent>
      {user?.role === "admin" && (
        <S.AdminButton onClick={handleOpenPopup}>
          צפייה בפעולות משתמשים
        </S.AdminButton>
      )}
      {isPopupOpen && <AdminPopup onClose={handleClosePopup} />}
    </S.PageWrapper>
  );
};

export default UsersPage;