import { createContext } from "react";
import type {AuthUser} from "@/entities/user";

export type AuthContextValue = {
    user: AuthUser | null;
    loading: boolean;
    refresh: () => Promise<AuthUser | null>;
    updateUser: (user: AuthUser) => void;
    logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
