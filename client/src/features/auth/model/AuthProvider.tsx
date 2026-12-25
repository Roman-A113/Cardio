import React, {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
import {getCurrentUser, logoutApi, type AuthUser} from "@/entities/user";
import {AuthContext} from "./authContext";

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);

    const refresh = useCallback(async () => {
        try {
            const {user: current} = await getCurrentUser();
            setUser(current);
            return current;
        } catch {
            setUser(null);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const updateUser = useCallback((updatedUser: AuthUser) => {
        setUser(updatedUser);
    }, []);

    useEffect(() => {
        let active = true;

        const loadCurrentUser = async () => {
            try {
                const {user: current} = await getCurrentUser();
                if (active) setUser(current);
            } catch {
                if (active) setUser(null);
            } finally {
                if (active) setLoading(false);
            }
        };

        void loadCurrentUser();
        return () => {
            active = false;
        };
    }, []);

    const logout = useCallback(async () => {
        await logoutApi();
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({user, loading, refresh, updateUser, logout}),
        [user, loading, refresh, updateUser, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
