export type {
    Appointment,
    CreateAppointmentDto,
    DoctorSlot,
} from "./model/types.ts";
export {
    getAppointments,
    createAppointment,
    getDoctorSlots,
} from "./api";