import { request } from "@/shared/api";
import type { MedicalStaffInput, Specialist } from "../model/types.ts";

export const getDoctors = () => request<Specialist[]>("/api/doctors");

export const getSpecialties = (staffType?: string) =>
    request<{ id: number; name: string }[]>(
        `/api/specialties?staffType=${staffType ?? "ALL"}`,
    );

export const getDepartments = () =>
    request<{ id: number; name: string }[]>("/api/departments");

export const createMedicalStaff = (body: MedicalStaffInput) =>
    request<{ id: number }>("/api/medical-staff", {
        method: "POST",
        body: JSON.stringify(body),
    });

export const updateMedicalStaff = (id: string, body: MedicalStaffInput) =>
    request<{ message: string }>(`/api/medical-staff/${id}`, {
        method: "PUT",
        body: JSON.stringify(body),
    });

export const deleteMedicalStaff = (id: string) =>
    request<{ message: string }>(`/api/medical-staff/${id}`, {
        method: "DELETE",
        body: JSON.stringify({}),
    });