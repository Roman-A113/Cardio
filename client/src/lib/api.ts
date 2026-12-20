import type {
  Appointment,
  CreateAppointmentDto,
  DoctorSlot,
} from "@/types/Appointment.ts";
import type { Specialist } from "@/types/Specialist.ts";
import { ApiError, request } from "@/shared/api";

export { ApiError };
export interface AuthUser {
  id: string;
  email: string;
  role: "PATIENT" | "ADMIN" | "DOCTOR";
  firstName: string | null;
  middleName: string | null;
  lastName: string | null;
  phone: string | null;
}

export const api = {
  register: (email: string, password: string) =>
    request<{ user: AuthUser }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  login: (email: string, password: string) =>
    request<{ user: AuthUser }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  logout: () =>
    request<{ message: string }>("/api/auth/logout", {
      method: "POST",
      body: JSON.stringify({}),
    }),
  getCurrentUser: () => request<{ user: AuthUser }>("/api/auth/me"),
  updateProfile: (profile: {
    firstName: string;
    middleName: string;
    lastName: string;
    phone: string;
  }) =>
    request<{ user: AuthUser }>("/api/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(profile),
    }),
  getDoctors: () => request<Specialist[]>("/api/doctors"),
  getSpecialties: (staffType?: string) =>
    request<{ id: number; name: string }[]>(
      `/api/specialties?staffType=${staffType ?? "ALL"}`,
    ),
  getAppointments: (params?: {
    staffId?: string;
    date?: string;
    status?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params?.staffId) qs.set("staffId", params.staffId);
    if (params?.date) qs.set("date", params.date);
    if (params?.status) qs.set("status", params.status);
    return request<Appointment[]>(`/api/appointments?${qs}`);
  },
  createAppointment: (body: CreateAppointmentDto) =>
    request<Appointment>(`/api/appointments`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  getDoctorSlots: (doctorId: number, date: string) =>
    request<DoctorSlot[]>(`/api/doctors/${doctorId}/slots?date=${date}`),
};
