import type { Specialist } from "@/types/Specialist.ts";

export const formatSlotTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
    });

export const formatDateRu = (iso: string) =>
    new Date(iso).toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });

export const doctorFullName = (doctor: Specialist | null) =>
    doctor
        ? [doctor.lastName, doctor.firstName, doctor.middleName]
            .filter(Boolean)
            .join(" ")
        : "";