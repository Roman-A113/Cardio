export interface Specialist {
  id: string;
  staffType?: "DOCTOR" | "NURSE";
  employmentType?: "MAIN" | "PART_TIME";
  specialtyId?: number | null;
  departmentId?: number | null;
  experienceYears?: number | null;
  group: "Врачи" | "Средний медицинский персонал";
  lastName: string;
  firstName: string;
  middleName: string;
  workType: string;
  position: string;
  specialty: string;
  department: string;
  education: string;
  certificate: string;
  category: string;
  experience: string;
  photoUrl: string | null;
}

export interface MedicalStaffInput {
  staffType: "DOCTOR" | "NURSE";
  lastName: string;
  firstName: string;
  middleName: string;
  employmentType: "MAIN" | "PART_TIME";
  position: string;
  education: string;
  certificate: string;
  category: string;
  experienceYears: number | null;
  photoUrl: string;
  specialtyId: number | null;
  departmentId: number | null;
}
