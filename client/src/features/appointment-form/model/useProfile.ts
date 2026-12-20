import { useEffect, useState } from "react";
import { ApiError } from "@/shared/api";
import {getCurrentUser} from "@/entities/user";

type ProfileDefaults = {
    patientName: string;
    patientPhone: string;
    patientEmail: string;
};

export function useProfile() {
    const [defaults, setDefaults] = useState<ProfileDefaults>({
        patientName: "",
        patientPhone: "",
        patientEmail: "",
    });
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        void (async () => {
            try {
                const { user } = await getCurrentUser();
                if (cancelled) return;
                setDefaults({
                    patientName: [user.lastName, user.firstName, user.middleName]
                        .filter(Boolean)
                        .join(" "),
                    patientPhone: user.phone ?? "",
                    patientEmail: user.email,
                });
            } catch (err) {
                if (cancelled || (err instanceof ApiError && err.status === 401)) return;
                setError(
                    err instanceof Error
                        ? `Не удалось загрузить данные профиля: ${err.message}`
                        : "Не удалось загрузить данные профиля",
                );
            }
        })();
        return () => { cancelled = true; };
    }, []);

    return { defaults, error };
}