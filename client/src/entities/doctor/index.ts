export type { MedicalStaffInput, Specialist } from "./model/types.ts";
export {
    createMedicalStaff,
    deleteMedicalStaff,
    getDepartments,
    getDoctors,
    getSpecialties,
    updateMedicalStaff,
} from "./api";