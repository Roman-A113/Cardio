import { useState } from "react";
import type { Specialist } from "@/entities/doctor/model/types.ts";
import { DoctorScheduleInfo } from "./DoctorScheduleInfo.tsx";
import { createAppointmentRequest } from "@/entities/appointment";

const minDesiredDate = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60_000,
).toISOString().slice(0, 10);

type FormState = {
    patientName: string;
    patientPhone: string;
    patientEmail: string;
    birthDate: string;
    desiredDate: string;
    comment: string;
};

type Props = {
    doctor: Specialist;
    initial: Partial<FormState>;
    onBack: () => void;
    onSuccess: () => void;
};

export function PatientForm({ doctor, initial, onBack, onSuccess }: Props) {
    const [form, setForm] = useState<FormState>({
        patientName: initial.patientName ?? "",
        patientPhone: initial.patientPhone ?? "",
        patientEmail: initial.patientEmail ?? "",
        birthDate: "",
        desiredDate: "",
        comment: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError("");
        try {
            if (!form.patientName.trim() || !form.patientPhone.trim() || !form.birthDate || !form.desiredDate) {
                throw new Error("Заполните ФИО, телефон, дату рождения и желаемую дату приёма");
            }
            await createAppointmentRequest({
                staffId: Number(doctor.id),
                desiredDate: form.desiredDate,
                patientName: form.patientName.trim(),
                patientPhone: form.patientPhone.trim(),
                birthDate: form.birthDate,
                patientEmail: form.patientEmail || undefined,
                comment: form.comment.trim() || undefined,
            });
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
            <label>
                Желаемая дата приёма:*
                <input
                    type="date"
                    value={form.desiredDate}
                    min={minDesiredDate}
                    onChange={(e) => setForm({ ...form, desiredDate: e.target.value })}
                    required
                />
            </label>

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
                К списку врачей
            </button>
            <button type="submit" disabled={submitting}>
                {submitting ? "Отправка…" : "Отправить заявку"}
            </button>
        </form>
    );
}