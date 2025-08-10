import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as S from "./Login.style";
import { useAuth } from "../../context/AuthContext";
import { login as loginUser } from "../../services/authService";

interface LoginFormState {
  user_name: string;
  password: string;
}

const Login = () => {
  const { login } = useAuth();
  const [form, setForm] = useState<LoginFormState>({
    user_name: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const token = await loginUser(form.user_name, form.password);
      login(token);
    } catch (err: any) {
      console.log("err",err);
      setError(err.response.data.message || "שגיאה בהתחברות");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <S.Container>
      <S.Form onSubmit={handleSubmit}>
        <S.Title>התחברות</S.Title>
        <S.Input
          name="user_name"
          type="text"
          placeholder="שם משתמש"
          value={form.user_name}
          onChange={handleChange}
          required
          autoComplete="user_name"
        />
        <S.Input
          name="password"
          type="password"
          placeholder="סיסמה"
          value={form.password}
          onChange={handleChange}
          required
          autoComplete="current-password"
        />
        <S.ErrorContainer>
          {error && (
            <S.ErrorText>{error}</S.ErrorText>
          )}
        </S.ErrorContainer>
        <S.Button type="submit" disabled={isLoading}>
          {isLoading ? "מתחבר..." : "התחבר/י"}
        </S.Button>
        <S.RegisterText>
          לא רשום/ה? <Link to="/register">להרשמה</Link>
        </S.RegisterText>
      </S.Form>
    </S.Container>
  );
};

export default Login;
