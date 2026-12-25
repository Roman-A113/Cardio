import { request } from "@/shared/api";
import type {
    Appointment,
    CreateAppointmentDto,
    CreateAppointmentRequestDto,
    DoctorSlot,
} from "../model/types.ts";

export const getAppointments = (params?: {
    staffId?: string;
    date?: string;
    status?: string;
}) => {
    const qs = new URLSearchParams();
    if (params?.staffId) qs.set("staffId", params.staffId);
    if (params?.date) qs.set("date", params.date);
    if (params?.status) qs.set("status", params.status);
    return request<Appointment[]>(`/api/appointments?${qs}`);
};

export const createAppointment = (body: CreateAppointmentDto) =>
    request<Appointment>("/api/appointments", {
        method: "POST",
        body: JSON.stringify(body),
    });

export const createAppointmentRequest = (body: CreateAppointmentRequestDto) =>
    request<{ message: string }>("/api/appointment-requests", {
        method: "POST",
        body: JSON.stringify(body),
    });

export const getDoctorSlots = (doctorId: number, date: string) =>
    request<DoctorSlot[]>(`/api/doctors/${doctorId}/slots?date=${date}`);