import type { Specialist } from "@/entities/doctor/model/types.ts";

export const doctorFullName = (doctor: Specialist | null) =>
    doctor
        ? [doctor.lastName, doctor.firstName, doctor.middleName]
            .filter(Boolean)
            .join(" ")
        : "";