import React, {useState} from "react";
import { login, register } from "@/entities/user";
import {useNavigate} from "react-router-dom";
import {ROUTES} from "@/shared/routes";
import {CONSENT} from "@/shared/constants";
import {useAuth} from "./useAuth";

export type AuthMode = "login" | "register";

export function useAuthForm() {
    const [mode, setMode] = useState<AuthMode>("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [consent, setConsent] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const {refresh} = useAuth();
    const isRegistering = mode === "register";

    const submit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        if (isRegistering && !consent) {
            setError(CONSENT.requiredMessage);
            return;
        }
        setSubmitting(true);

        try {
            if (isRegistering) {
                await register(email, password, consent);
            } else {
                await login(email, password);
            }
            await refresh();
            navigate(ROUTES.home, {replace: true});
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
        setConsent(false);
        setMode(isRegistering ? "login" : "register");
    };

    return {
        isRegistering,
        email,
        setEmail,
        password,
        setPassword,
        consent,
        setConsent,
        error,
        submitting,
        submit,
        toggleMode,
    };

}
