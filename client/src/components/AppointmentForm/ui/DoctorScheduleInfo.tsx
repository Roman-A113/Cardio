import type { Specialist } from "@/types/Specialist.ts";
import { doctorFullName } from "../model/doctorFullName.ts";

export function DoctorScheduleInfo({ doctor }: { doctor: Specialist }) {
    return (
        <div className="schedule-doctor-info">
            <p className="schedule-doctor-name">{doctorFullName(doctor)}</p>
            <p><strong>Специальность:</strong> {doctor.specialty}</p>
            <p><strong>Штатная должность:</strong> {doctor.position}</p>
        </div>
    );
}