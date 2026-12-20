"use client";

import {useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState} from "react";
import type {DoctorSlot} from "@/entities/appointment/model/types.ts";
import type {Specialist} from "@/entities/doctor/model/types.ts";
import {useDoctors} from "../model/useDoctors.ts";
import {useProfile} from "../model/useProfile.ts";
import {useDoctorSchedule} from "../model/useDoctorSchedule.ts";
import {DoctorFilters} from "./DoctorFilters.tsx";
import {DoctorList} from "./DoctorList.tsx";
import {ScheduleModal} from "./ScheduleModal.tsx";
import "./AppointmentForm.css";

export default function AppointmentForm() {
    const {doctors, specialties, loading: doctorsLoading, error} = useDoctors();
    const {defaults: profileDefaults, error: profileError} = useProfile();
    const {
        availableDates,
        loading: scheduleLoading,
        load: loadSchedule,
        reset: resetSchedule,
    } = useDoctorSchedule();

    const [search, setSearch] = useState("");
    const [specialtyFilter, setSpecialtyFilter] = useState("");
    const [selectedDoctor, setSelectedDoctor] = useState<Specialist | null>(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedSlot, setSelectedSlot] = useState<DoctorSlot | null>(null);
    const [scheduleOpen, setScheduleOpen] = useState(false);
    const [message, setMessage] = useState("");

    const appointmentTitleRef = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => {
        const align = () => {
            const aboutLink = Array.from(
                document.querySelectorAll<HTMLAnchorElement>(".main-nav a"),
            ).find((l) => l.textContent?.trim() === "Об институте");
            const title = appointmentTitleRef.current;
            if (aboutLink && title) {
                title.style.textIndent = `${
                    aboutLink.getBoundingClientRect().left -
                    title.getBoundingClientRect().left
                }px`;
            }
        };
        align();
        window.addEventListener("resize", align);
        return () => window.removeEventListener("resize", align);
    }, []);

    const handleCloseSchedule = useCallback(() => {
        resetSchedule();
        setScheduleOpen(false);
        setSelectedSlot(null);
        setSelectedDoctor(null);
        setSelectedDate("");
    }, [resetSchedule]);
    useEffect(() => {
        if (!scheduleOpen || error) {
            return;
        }

        const previousBodyOverflow = document.body.style.overflow;
        const previousRootOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                handleCloseSchedule();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousBodyOverflow;
            document.documentElement.style.overflow = previousRootOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [scheduleOpen, error, handleCloseSchedule]);

    const filteredDoctors = useMemo(() => {
        const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const specialty = specialtyFilter.trim().toLowerCase();
        return doctors.filter((d) => {
            const name = [d.lastName, d.firstName, d.middleName].filter(Boolean).join(" ");
            const fields = [name, d.specialty, d.position, d.department].map((f) => f.toLowerCase());
            const matchesSearch = terms.every((t) => fields.some((f) => f.includes(t)));
            const matchesSpecialty = !specialty || d.specialty.trim().toLowerCase() === specialty;
            return matchesSearch && matchesSpecialty;
        });
    }, [doctors, search, specialtyFilter]);


    const handleSelectDoctor = (doctor: Specialist) => {
        setSelectedDoctor(doctor);
        setSelectedSlot(null);
        setSelectedDate("");
        setScheduleOpen(true);
        void loadSchedule(Number(doctor.id));
    };

    const handleSuccess = () => {
        setMessage("Запись оформлена успешно!");
        handleCloseSchedule();
    };

    if (error) {
        return (
            <section className="appointment-form">
                <h2>Запись на приём</h2>
                <div className="appointment-error">{error}</div>
                <button
                    type="button"
                    onClick={() => {
                        window.location.reload();
                    }}
                >
                    Попробовать ещё раз
                </button>
            </section>
        );
    }

    return (
        <section className="appointment-form" ref={appointmentTitleRef}>
            <h2>Запись на приём</h2>
            {message && <div className="appointment-message">{message}</div>}
            {profileError && (
                <div className="appointment-error" role="status">{profileError}</div>
            )}

            <div className="appointment-layout">
                <div className="col-doctors">
                    <h3>Выберите врача</h3>
                    <DoctorFilters
                        search={search}
                        onSearchChange={setSearch}
                        specialty={specialtyFilter}
                        onSpecialtyChange={setSpecialtyFilter}
                        specialties={specialties}
                    />
                    <DoctorList
                        doctors={filteredDoctors}
                        selectedId={selectedDoctor?.id}
                        loading={doctorsLoading}
                        onSelect={handleSelectDoctor}
                    />
                </div>
            </div>

            {scheduleOpen && selectedDoctor && (
                <ScheduleModal
                    doctor={selectedDoctor}
                    dates={availableDates}
                    loading={scheduleLoading}
                    selectedDate={selectedDate}
                    selectedSlot={selectedSlot}
                    profileDefaults={profileDefaults}
                    onClose={handleCloseSchedule}
                    onSelectDate={(d) => {
                        setSelectedDate(d);
                        setSelectedSlot(null);
                    }}
                    onSelectSlot={setSelectedSlot}
                    onBackToSlots={() => setSelectedSlot(null)}
                    onSuccess={handleSuccess}
                />
            )}
        </section>
    );
}