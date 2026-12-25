import { request } from "@/shared/api";
import type { AuthUser } from "../model/types";

export const register = (
    email: string,
    password: string,
    consentAccepted: boolean,
) =>
    request<{ user: AuthUser }>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password, consentAccepted }),
    });

export const login = (email: string, password: string) =>
    request<{ user: AuthUser }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });

export const logoutApi = () =>
    request<{ message: string }>("/api/auth/logout", {
        method: "POST",
        body: JSON.stringify({}),
    });

export const getCurrentUser = () =>
    request<{ user: AuthUser }>("/api/auth/me");

export const updateProfile = (profile: {
    firstName: string;
    middleName: string;
    phone: string;
}) =>
    request<{ user: AuthUser }>("/api/auth/profile", {
        method: "PATCH",
        body: JSON.stringify(profile),
    });