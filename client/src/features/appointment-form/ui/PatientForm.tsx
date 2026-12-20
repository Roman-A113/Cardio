import { useState } from "react";
import type { CreateAppointmentDto } from "@/entities/appointment/model/types.ts";
import type { Specialist } from "@/entities/doctor/model/types.ts";
import { DoctorScheduleInfo } from "./DoctorScheduleInfo.tsx";
import { formatDateRu, formatSlotTime } from "../lib/utils.ts";
import {createAppointment} from "@/entities/appointment";

type FormState = {
    patientName: string;
    patientPhone: string;
    patientEmail: string;
    birthDate: string;
    comment: string;
};

type Props = {
    doctor: Specialist;
    slotStart: string;
    initial: Partial<FormState>;
    onBack: () => void;
    onSuccess: () => void;
};

export function PatientForm({ doctor, slotStart, initial, onBack, onSuccess }: Props) {
    const [form, setForm] = useState<FormState>({
        patientName: initial.patientName ?? "",
        patientPhone: initial.patientPhone ?? "",
        patientEmail: initial.patientEmail ?? "",
        birthDate: "",
        comment: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError("");
        try {
            if (!form.patientName || !form.patientPhone || !form.birthDate) {
                throw new Error("Заполните ФИО, телефон и дату рождения");
            }
            const body: CreateAppointmentDto = {
                staffId: Number(doctor.id),
                scheduledAt: slotStart,
                type: "PAID",
                source: "SITE",
                comment: `Дата рождения: ${form.birthDate}. ` + (form.comment || ""),
                patientName: form.patientName,
                patientPhone: form.patientPhone,
                patientEmail: form.patientEmail || undefined,
            };
            await createAppointment(body);
            onSuccess();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Ошибка записи на приём");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <DoctorScheduleInfo doctor={doctor} />
            <div className="schedule-doctor-info">
                <p><strong>Время:</strong> {formatDateRu(slotStart)} в {formatSlotTime(slotStart)}</p>
                <p><strong>Тип записи:</strong> Платно</p>
            </div>

            <label>
                ФИО пациента:*
                <input
                    type="text"
                    value={form.patientName}
                    onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                    required
                />
            </label>
            <label>
                Телефон:*
                <input
                    type="tel"
                    value={form.patientPhone}
                    onChange={(e) => setForm({ ...form, patientPhone: e.target.value })}
                    required
                />
            </label>
            <label>
                Дата рождения:*
                <input
                    type="date"
                    value={form.birthDate}
                    onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                    required
                />
            </label>
            <label>
                Email:
                <input
                    type="email"
                    value={form.patientEmail}
                    onChange={(e) => setForm({ ...form, patientEmail: e.target.value })}
                />
            </label>
            <label>
                Комментарий:
                <textarea
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                />
            </label>

            {error && <div className="appointment-error">{error}</div>}

            <button type="button" className="appointment-back-button" onClick={onBack}>
                Выбрать другое время
            </button>
            <button type="submit" disabled={submitting}>
                {submitting ? "Оформление…" : "Записаться"}
            </button>
        </form>
    );
}