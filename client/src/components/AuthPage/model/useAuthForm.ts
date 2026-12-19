import React, {useState} from "react";
import {api} from "@/lib/api.ts";
import {useNavigate} from "react-router-dom";

export type AuthMode = "login" | "register";

export function useAuthForm() {
    const [mode, setMode] = useState<AuthMode>("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const isRegistering = mode === "register";

    const submit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            if (isRegistering) {
                await api.register(email, password);
            } else {
                await api.login(email, password);
            }
            navigate("/lk", {replace: true});
        } catch (requestError) {
            setError(
                requestError instanceof Error
                    ? requestError.message
                    : "Не удалось выполнить запрос",
            );
        } finally {
            setSubmitting(false);
        }
    };
    const toggleMode = () => {
        setError("");
        setMode(isRegistering ? "login" : "register");
    };

    return {
        isRegistering,
        email,
        setEmail,
        password,
        setPassword,
        error,
        submitting,
        submit,
        toggleMode,
    };

}