import type { Specialist } from "@/entities/doctor/model/types.ts";

export const getFullName = (specialist: Specialist) =>
  [specialist.lastName, specialist.firstName, specialist.middleName]
    .filter(Boolean)
    .join(" ");

