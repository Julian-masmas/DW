import { useMutation } from "@tanstack/react-query";

import { authApi, type AuthRequest } from "./auth";

export function useLogin() {
    return useMutation({
        mutationFn: (dto: AuthRequest) => authApi.login(dto),
    });
}

export function useRegister() {
    return useMutation({
        mutationFn: (dto: AuthRequest) => authApi.register(dto),
    });
}
