import { useEffect, useRef } from "react";
import type { DoctorSlot } from "@/entities/appointment/model/types.ts";
import type { Specialist } from "@/entities/doctor/model/types.ts";
import type { AvailableDate } from "../model/useDoctorSchedule.ts";
import { DoctorScheduleInfo } from "./DoctorScheduleInfo.tsx";
import { SlotPicker } from "./SlotPicker.tsx";
import { PatientForm } from "./PatientForm.tsx";

type Props = {
    doctor: Specialist;
    dates: AvailableDate[];
    loading: boolean;
    selectedDate: string;
    selectedSlot: DoctorSlot | null;
    profileDefaults: {
        firstName: string;
        middleName: string;
        patientPhone: string;
        patientEmail: string;
    };
    onClose: () => void;
    onSelectDate: (date: string) => void;
    onSelectSlot: (slot: DoctorSlot) => void;
    onBackToSlots: () => void;
    onSuccess: () => void;
};

export function ScheduleModal({
                                  doctor,
                                  dates,
                                  loading,
                                  selectedDate,
                                  selectedSlot,
                                  profileDefaults,
                                  onClose,
                                  onSelectDate,
                                  onSelectSlot,
                                  onBackToSlots,
                                  onSuccess,
                              }: Props) {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: 0 });
    }, [selectedSlot]);

    return (
        <div
            className="schedule-modal-backdrop"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <section
                className="schedule-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="schedule-modal-title"
            >
                <button
                    type="button"
                    className="schedule-modal-close"
                    onClick={onClose}
                    aria-label="Закрыть окно записи"
                >
                    ×
                </button>
                <h3 id="schedule-modal-title">
                    {selectedSlot ? "Данные пациента" : "Расписание"}
                </h3>

                {!selectedSlot && <DoctorScheduleInfo doctor={doctor} />}

                <div className="schedule-modal-scroll" ref={scrollRef}>
                    {selectedSlot ? (
                        <PatientForm
                            doctor={doctor}
                            slotStart={selectedSlot.start}
                            initial={profileDefaults}
                            onBack={onBackToSlots}
                            onSuccess={onSuccess}
                        />
                    ) : loading ? (
                        <p>Загрузка расписания…</p>
                    ) : dates.length === 0 ? (
                        <p className="no-results">Нет свободного времени на ближайшие 30 дней.</p>
                    ) : (
                        <SlotPicker
                            days={dates}
                            selectedDate={selectedDate}
                            onSelectDate={onSelectDate}
                            onSelectSlot={onSelectSlot}
                        />
                    )}
                </div>
            </section>
        </div>
    );
}