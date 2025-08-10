import { apiFetch } from "./api";
import { User } from "./types";

export const usersService = {
  async getAllUsers(): Promise<User[]> {
    return apiFetch<User[]>(`/api/users/all`);
  },
};