import { clearAuthSession, loadAuthSession } from "./auth.storage";

export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

type HttpOptions = RequestInit & {
    auth?: boolean;
};

export async function http<T>(path: string, options?: HttpOptions): Promise<T> {
    const { auth, ...fetchOptions } = options ?? {};
    const session = loadAuthSession();
    const headers = new Headers(fetchOptions.headers ?? {});
    const shouldAttachJsonHeader = fetchOptions.body !== undefined && !(fetchOptions.body instanceof FormData);

    if (shouldAttachJsonHeader && !headers.has("Content-Type")) {
        headers.set("Content-Type", "application/json");
    }

    if (auth !== false && session?.token && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${session.token}`);
    }

    const res = await fetch(`${API_URL}${path}`, {
        ...fetchOptions,
        headers,
    });

    if (res.status === 401 && auth !== false) {
        clearAuthSession();
    }

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `HTTP ${res.status}`);
    }
    if (res.status === 204) return undefined as T;
    return res.json() as Promise<T>;
}
