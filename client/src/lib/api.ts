import { ApiError } from "@/shared/api";
import { getDoctors, getSpecialties } from "@/entities/doctor";
import {
  getAppointments,
  createAppointment,
  getDoctorSlots,
} from "@/entities/appointment";
import {
  register,
  login,
  logout,
  getCurrentUser,
  updateProfile,
} from "@/entities/user";

export { ApiError };
export type { AuthUser } from "@/entities/user";

export const api = {
  register,
  login,
  logout,
  getCurrentUser,
  updateProfile,
  getDoctors,
  getSpecialties,
  getAppointments,
  createAppointment,
  getDoctorSlots,
};