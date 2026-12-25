import type { Specialist } from "@/entities/doctor/model/types.ts";
import { PatientForm } from "./PatientForm.tsx";

type Props = {
    doctor: Specialist;
    profileDefaults: {
        firstName: string;
        middleName: string;
        patientPhone: string;
        patientEmail: string;
    };
    profileLoading: boolean;
    onClose: () => void;
    onSuccess: () => void;
};

export function AppointmentRequestModal({
                                  doctor,
                                  profileDefaults,
                                  profileLoading,
                                  onClose,
                                  onSuccess,
                              }: Props) {
    return (
        <div
            className="appointment-request-modal-backdrop"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <section
                className="appointment-request-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="appointment-request-modal-title"
            >
                <button
                    type="button"
                    className="appointment-request-modal-close"
                    onClick={onClose}
                    aria-label="Закрыть окно записи"
                >
                    ×
                </button>
                <h3 id="appointment-request-modal-title">Заявка на приём</h3>

                <div className="appointment-request-modal-scroll">
                    {profileLoading ? (
                        <p role="status">Загружаем данные профиля…</p>
                    ) : (
                        <PatientForm
                            doctor={doctor}
                            initial={profileDefaults}
                            onBack={onClose}
                            onSuccess={onSuccess}
                        />
                    )}
                </div>
            </section>
        </div>
    );
}