import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError } from "@/shared/api";
import type { Appointment } from "@/entities/appointment/model/types.ts";
import {getCurrentUser, logoutApi} from "@/entities/user";
import {getAppointments} from "@/entities/appointment";
import { ROUTES } from "@/shared/routes";

export type ProfileFormState = {
    firstName: string;
    middleName: string;
    lastName: string;
    phone: string;
};

export function useAccount() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [email, setEmail] = useState("");
    const [initialProfile, setInitialProfile] = useState<ProfileFormState>({
        firstName: "",
        middleName: "",
        lastName: "",
        phone: "",
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        let active = true;

        const loadAccount = async () => {
            try {
                const { user } = await getCurrentUser();
                if (!active) return;
                setEmail(user.email);
                setInitialProfile({
                    firstName: user.firstName ?? "",
                    middleName: user.middleName ?? "",
                    lastName: user.lastName ?? "",
                    phone: user.phone ?? "",
                });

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
                if (active) setLoading(false);
            }
        };

        void loadAccount();
        return () => {
            active = false;
        };
    }, [navigate]);

    const logout = async () => {
        setLoggingOut(true);
        setError("");
        try {
            await logoutApi();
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
        loading,
        error,
        loggingOut,
        logout,
        setError,
    };
}