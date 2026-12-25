export type {
    Appointment,
    CreateAppointmentDto,
    CreateAppointmentRequestDto,
    DoctorSlot,
} from "./model/types.ts";
export {
    getAppointments,
    createAppointment,
    createAppointmentRequest,
    getDoctorSlots,
} from "./api";