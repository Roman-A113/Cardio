import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError } from "@/shared/api";
import type { Appointment } from "@/entities/appointment/model/types.ts";
import {getAppointments} from "@/entities/appointment";
import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/routes";

export type ProfileFormState = {
    firstName: string;
    middleName: string;
    phone: string;
};

export function useAccount() {
    const {user, loading: authLoading, logout: logoutAuth} = useAuth();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [appointmentsLoading, setAppointmentsLoading] = useState(true);
    const [error, setError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);
    const navigate = useNavigate();

    const email = user?.email ?? "";
    const initialProfile: ProfileFormState = {
        firstName: user?.firstName ?? "",
        middleName: user?.middleName ?? "",
        phone: user?.phone ?? "",
    };

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            navigate(ROUTES.auth, { replace: true });
            return;
        }

        let active = true;
        const loadAppointments = async () => {
            try {
                const userAppointments = await getAppointments();
                if (active) setAppointments(userAppointments);
            } catch (loadError) {
                if (!active) return;
                if (loadError instanceof ApiError && loadError.status === 401) {
                    navigate(ROUTES.auth, { replace: true });
                } else {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : "Не удалось загрузить личный кабинет",
                    );
                }
            } finally {
                if (active) setAppointmentsLoading(false);
            }
        };

        void loadAppointments();
        return () => {
            active = false;
        };
    }, [authLoading, user, navigate]);

    const logout = async () => {
        setLoggingOut(true);
        setError("");
        try {
            await logoutAuth();
            navigate(ROUTES.auth, { replace: true });
        } catch (logoutError) {
            setError(
                logoutError instanceof Error
                    ? logoutError.message
                    : "Не удалось выйти из аккаунта",
            );
        } finally {
            setLoggingOut(false);
        }
    };

    return {
        appointments,
        email,
        initialProfile,
        loading: authLoading || !user || appointmentsLoading,
        error,
        loggingOut,
        logout,
        setError,
    };
}
