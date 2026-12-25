import { useMemo } from "react";
import { useAuth } from "@/features/auth";

type ProfileDefaults = {
    firstName: string;
    middleName: string;
    patientPhone: string;
    patientEmail: string;
};

export function useProfile() {
    const {user, loading} = useAuth();

    const defaults = useMemo<ProfileDefaults>(
        () => ({
            firstName: user?.firstName ?? "",
            middleName: user?.middleName ?? "",
            patientPhone: user?.phone ?? "",
            patientEmail: user?.email ?? "",
        }),
        [user],
    );

    return { defaults, loading };
}
