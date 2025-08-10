import {
  AuthTokenResponse,
  LoginCredentials,
  RegisterCredentials,
} from "./types";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: object;
  token?: string;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const {
    body,
    token = localStorage.getItem("token"),
    headers,
    ...rest
  } = options;

  const config: RequestInit = {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  let responseData;
  try {
    responseData = await response.json();
  } catch {
    responseData = {};
  }

  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem("token");
    window.location.href = "/login";
    throw new Error(
      responseData.message || "התוקף של הטוקן פג. אנא התחבר מחדש."
    );
  }

  if (!response.ok) {
    throw new Error(responseData.message || "Unexpected error");
  }

  return responseData;
}

export async function login(
  credentials: LoginCredentials
): Promise<AuthTokenResponse> {
  return apiFetch(`/auth/login`, {
    method: "POST",
    body: credentials,
    token: undefined,
  });
}

export async function register(
  credentials: RegisterCredentials
): Promise<AuthTokenResponse> {
  return apiFetch(`/auth/register`, {
    method: "POST",
    body: credentials,
    token: undefined,
  });
}
