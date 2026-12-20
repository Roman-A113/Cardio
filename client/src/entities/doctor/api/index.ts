import { request } from "@/shared/api";
import type { Specialist } from "../model/types.ts";

export const getDoctors = () => request<Specialist[]>("/api/doctors");

export const getSpecialties = (staffType?: string) =>
    request<{ id: number; name: string }[]>(
        `/api/specialties?staffType=${staffType ?? "ALL"}`,
    );