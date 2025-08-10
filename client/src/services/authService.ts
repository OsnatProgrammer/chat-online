import axios from "axios";

const API_URL = "http://localhost:5000/auth";

export async function login(user_name: string, password: string): Promise<string> {  
  const response = await axios.post(`${API_URL}/login`, { user_name, password });
  return response.data.token;
}

export async function register(user_name: string, password: string) {
  const response = await axios.post(`${API_URL}/register`, { user_name, password });
  return response.data;
}
