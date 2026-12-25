import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { CreateAppointmentDto } from "@/entities/appointment/model/types.ts";
import type { Specialist } from "@/entities/doctor/model/types.ts";
import {createAppointment} from "@/entities/appointment";
import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/routes";
import { CONSENT } from "@/shared/constants";
import { DoctorScheduleInfo } from "./DoctorScheduleInfo.tsx";
import { formatDateRu, formatSlotTime } from "../lib/utils.ts";

type FormState = {
    firstName: string;
    middleName: string;
    patientPhone: string;
    patientEmail: string;
    birthDate: string;
    comment: string;
    consent: boolean;
};

type Props = {
    doctor: Specialist;
    slotStart: string;
    initial: {
        firstName: string;
        middleName: string;
        patientPhone: string;
        patientEmail: string;
    };
    onBack: () => void;
    onSuccess: () => void;
};

export function PatientForm({ doctor, slotStart, initial, onBack, onSuccess }: Props) {
    const {user} = useAuth();
    const isGuest = !user;
    const [form, setForm] = useState<FormState>({
        firstName: initial.firstName ?? "",
        middleName: initial.middleName ?? "",
        patientPhone: initial.patientPhone ?? "",
        patientEmail: initial.patientEmail ?? "",
        birthDate: "",
        comment: "",
        consent: false,
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        if (!form.firstName.trim() || !form.patientPhone.trim() || !form.birthDate) {
            setError("Заполните имя, телефон и дату рождения");
            return;
        }
        if (isGuest && !form.consent) {
            setError(CONSENT.requiredMessage);
            return;
        }
        setSubmitting(true);
        try {
            const body: CreateAppointmentDto = {
                staffId: Number(doctor.id),
                scheduledAt: slotStart,
                type: "PAID",
                source: "SITE",
                comment: `Дата рождения: ${form.birthDate}. ` + (form.comment || ""),
                patientName: [form.firstName.trim(), form.middleName.trim()]
                    .filter(Boolean)
                    .join(" "),
                patientPhone: form.patientPhone,
                patientEmail: form.patientEmail || undefined,
                ...(isGuest ? {consentAccepted: form.consent} : {}),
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
                Имя:*
                <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    required
                />
            </label>
            <label>
                Отчество:
                <input
                    type="text"
                    value={form.middleName}
                    onChange={(e) => setForm({ ...form, middleName: e.target.value })}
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

            {isGuest && (
                <label className="appointment-consent">
                    <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    />
                    <span>
                        Я даю{" "}
                        <Link to={ROUTES.consent} target="_blank" rel="noopener noreferrer">
                            {CONSENT.linkText}
                        </Link>
                    </span>
                </label>
            )}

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
