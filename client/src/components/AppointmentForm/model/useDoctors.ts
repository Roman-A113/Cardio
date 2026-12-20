import { useEffect, useState } from "react";
import { api } from "@/lib/api.ts";
import type { Specialist } from "@/entities/doctor/model/types.ts";

export function useDoctors() {
    const [doctors, setDoctors] = useState<Specialist[]>([]);
    const [specialties, setSpecialties] = useState<{ id: number; name: string }[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;
        void (async () => {
            try {
                setError("");
                const [doctorsData, specialtiesData] = await Promise.all([
                    api.getDoctors(),
                    api.getSpecialties("ALL"),
                ]);
                if (!cancelled) {
                    setDoctors(doctorsData);
                    setSpecialties(specialtiesData);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : "Не удалось загрузить врачей и специальности");
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => { cancelled = true; };
    }, []);

    return { doctors, specialties, loading, error };
}