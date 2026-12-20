import type { Specialist } from "@/entities/doctor/model/types.ts";
import { doctorFullName } from "../model/doctorFullName.ts";

type Props = {
    doctor: Specialist;
    selected: boolean;
    onSelect: (doctor: Specialist) => void;
};

export function DoctorCard({ doctor, selected, onSelect }: Props) {
    return (
        <li>
            <button
                type="button"
                onClick={() => onSelect(doctor)}
                className={`doctor-card ${selected ? "selected" : ""}`}
            >
                <div className="doctor-info">
                    <strong>
                        {doctorFullName(doctor)}
                    </strong>
                    <p>{doctor.position}</p>
                    <p>{doctor.specialty}</p>
                </div>
            </button>
        </li>
    );
}