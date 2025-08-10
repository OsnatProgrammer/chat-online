import { apiFetch } from "./api";
import { AuditLog } from "./types";

export const getAuditLogs = async (): Promise<AuditLog[]> => {
  return apiFetch<AuditLog[]>(`/api/audit`);
};