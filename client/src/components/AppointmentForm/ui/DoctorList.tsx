import type { Specialist } from "@/entities/doctor/model/types.ts";
import { DoctorCard } from "./DoctorCard.tsx";

type Props = {
    doctors: Specialist[];
    selectedId?: string;
    loading: boolean;
    onSelect: (doctor: Specialist) => void;
};

export function DoctorList({ doctors, selectedId, loading, onSelect }: Props) {
    if (loading) return <p>Загрузка врачей…</p>;
    if (doctors.length === 0)
        return <p className="no-results">Врачей не найдено по заданным фильтрам.</p>;

    return (
        <ul className="doctor-list">
            {doctors.map((d) => (
                <DoctorCard
                    key={d.id}
                    doctor={d}
                    selected={selectedId === d.id}
                    onSelect={onSelect}
                />
            ))}
        </ul>
    );
}