import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as S from "./Register.style";
import { register } from "../../services/authService";

interface RegisterFormState {
  user_name: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const [form, setForm] = useState<RegisterFormState>({
    user_name: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate(); 

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("הסיסמאות לא תואמות");
      return;
    }

    try {
      await register(form.user_name, form.password);
      alert("נרשמת בהצלחה! ניתן להתחבר כעת.");
      navigate("/login");
    } catch (error: any) {
      console.error("Registration error:", error);
      alert("אירעה שגיאה בהרשמה: " + (error?.response?.data?.message || "נסה/י שוב"));
    }
  };

  return (
    <S.Container>
      <S.Form onSubmit={handleSubmit}>
        <S.Title>הרשמה</S.Title>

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
          autoComplete="new-password"
        />

        <S.Input
          name="confirmPassword"
          type="password"
          placeholder="אימות סיסמה"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          autoComplete="new-password"
        />

        <S.Button type="submit">הרשם/י</S.Button>

        <S.LoginText>
          כבר רשום/ה? <Link to="/login">התחבר/י כאן</Link>
        </S.LoginText>
      </S.Form>
    </S.Container>
  );
};

export default Register;
