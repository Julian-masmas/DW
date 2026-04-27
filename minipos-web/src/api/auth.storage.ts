export const AUTH_STORAGE_KEY = "minipos.auth";

export type AuthSession = {
    token: string;
    username: string;
    role: string;
    roleId: number;
};

export function loadAuthSession(): AuthSession | null {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!rawValue) {
        return null;
    }

    try {
        return JSON.parse(rawValue) as AuthSession;
    } catch {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        return null;
    }
}

export function saveAuthSession(session: AuthSession) {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}

export function clearAuthSession() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
}
