import type { Specialist } from "@/types/Specialist.ts";

export const doctorFullName = (doctor: Specialist | null) =>
    doctor
        ? [doctor.lastName, doctor.firstName, doctor.middleName]
            .filter(Boolean)
            .join(" ")
        : "";