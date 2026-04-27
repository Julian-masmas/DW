import { http } from "./http";
import type { AuthSession } from "./auth.storage";
export { AUTH_STORAGE_KEY, clearAuthSession, loadAuthSession, saveAuthSession } from "./auth.storage";
export type { AuthSession } from "./auth.storage";

export type AuthRequest = {
    username: string;
    password: string;
};

export const authApi = {
    login: (dto: AuthRequest) =>
        http<AuthSession>("/api/auth/login", {
            method: "POST",
            body: JSON.stringify(dto),
            auth: false,
        }),
    register: (dto: AuthRequest) =>
        http<AuthSession>("/api/auth/register", {
            method: "POST",
            body: JSON.stringify(dto),
            auth: false,
        }),
};
