import { useState } from "react";

import { useLogin, useRegister } from "../api/auth.queries";
import type { AuthSession } from "../api/auth";

type Props = {
    mode: "login" | "register";
    onAuthSuccess: (session: AuthSession) => void;
};

export default function AuthPage({ mode, onAuthSuccess }: Props) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const loginMutation = useLogin();
    const registerMutation = useRegister();

    const isLogin = mode === "login";
    const activeMutation = isLogin ? loginMutation : registerMutation;

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const session = await activeMutation.mutateAsync({ username, password });
        onAuthSuccess(session);
    }

    return (
        <section className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm">
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold">
                    {isLogin ? "Iniciar sesion" : "Crear usuario"}
                </h1>
                <p className="text-sm text-slate-600">
                    {isLogin
                        ? "Ingresa con tus credenciales para cargar el menu de tu rol."
                        : "El registro crea usuarios con rol USER por defecto."}
                </p>
            </div>

            <form className="mt-6 space-y-4" onSubmit={onSubmit}>
                <div>
                    <label className="mb-1 block text-sm font-medium">Usuario</label>
                    <input
                        className="w-full rounded-lg border px-3 py-2"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium">Contrasena</label>
                    <input
                        className="w-full rounded-lg border px-3 py-2"
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        minLength={6}
                        required
                    />
                </div>

                <button
                    className="w-full rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
                    disabled={activeMutation.isPending}
                >
                    {activeMutation.isPending
                        ? (isLogin ? "Ingresando..." : "Creando usuario...")
                        : (isLogin ? "Login" : "Register")}
                </button>
            </form>

            {activeMutation.isError && (
                <p className="mt-4 text-sm text-red-600">{String(activeMutation.error)}</p>
            )}
        </section>
    );
}
