import type { Specialist } from "@/types/Specialist.ts";

export const getFullName = (specialist: Specialist) =>
  [specialist.lastName, specialist.firstName, specialist.middleName]
    .filter(Boolean)
    .join(" ");

