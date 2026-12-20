export interface AuthUser {
    id: string;
    email: string;
    role: "PATIENT" | "ADMIN" | "DOCTOR";
    firstName: string | null;
    middleName: string | null;
    lastName: string | null;
    phone: string | null;
}
