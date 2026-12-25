import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { Specialist } from "@/entities/doctor/model/types.ts";
import { createAppointmentRequest } from "@/entities/appointment";
import { useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/routes";
import { CONSENT } from "@/shared/constants";
import { DoctorScheduleInfo } from "./DoctorScheduleInfo.tsx";

const minDesiredDate = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60_000,
).toISOString().slice(0, 10);

type FormState = {
    firstName: string;
    middleName: string;
    patientPhone: string;
    patientEmail: string;
    birthDate: string;
    desiredDate: string;
    comment: string;
    consent: boolean;
};

type Props = {
    doctor: Specialist;
    initial: Partial<FormState>;
    onBack: () => void;
    onSuccess: () => void;
};

export function PatientForm({ doctor, initial, onBack, onSuccess }: Props) {
    const {user} = useAuth();
    const isGuest = !user;
    const [form, setForm] = useState<FormState>({
        firstName: initial.firstName ?? "",
        middleName: initial.middleName ?? "",
        patientPhone: initial.patientPhone ?? "",
        patientEmail: initial.patientEmail ?? "",
        birthDate: "",
        desiredDate: "",
        comment: "",
        consent: false,
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        if (
            !form.firstName.trim() ||
            !form.patientPhone.trim() ||
            !form.birthDate ||
            !form.desiredDate
        ) {
            setError("Заполните имя, телефон, дату рождения и желаемую дату приёма");
            return;
        }
        if (isGuest && !form.consent) {
            setError(CONSENT.requiredMessage);
            return;
        }
        setSubmitting(true);
        try {
            await createAppointmentRequest({
                staffId: Number(doctor.id),
                desiredDate: form.desiredDate,
                firstName: form.firstName.trim(),
                middleName: form.middleName.trim() || undefined,
                patientPhone: form.patientPhone.trim(),
                birthDate: form.birthDate,
                patientEmail: form.patientEmail || undefined,
                comment: form.comment.trim() || undefined,
                ...(isGuest ? { consentAccepted: form.consent } : {}),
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
                К списку врачей
            </button>
            <button type="submit" disabled={submitting}>
                {submitting ? "Отправка…" : "Отправить заявку"}
            </button>
        </form>
    );
}
