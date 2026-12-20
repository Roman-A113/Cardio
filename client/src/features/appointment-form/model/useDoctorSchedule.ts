import { useCallback, useRef, useState } from "react";
import type { DoctorSlot } from "@/entities/appointment/model/types.ts";
import {getDoctorSlots} from "@/entities/appointment";

export type AvailableDate = { date: string; slots: DoctorSlot[] };

export function useDoctorSchedule() {
    const [availableDates, setAvailableDates] = useState<AvailableDate[]>([]);
    const [loading, setLoading] = useState(false);
    const requestId = useRef(0);

    const reset = useCallback(() => {
        requestId.current += 1;
        setAvailableDates([]);
        setLoading(false);
    }, []);

    const load = useCallback(async (doctorId: number) => {
        requestId.current += 1;
        const myId = requestId.current;
        setLoading(true);
        setAvailableDates([]);
        try {
            const today = new Date();
            const dates: AvailableDate[] = [];
            for (let i = 0; i < 30; i++) {
                if (myId !== requestId.current) break;
                const d = new Date(today);
                d.setDate(today.getDate() + i);
                const dateStr = d.toISOString().split("T")[0];
                try {
                    const slots = await getDoctorSlots(doctorId, dateStr);
                    const available = slots.filter((s) => s.available);
                    if (available.length > 0 && myId === requestId.current) {
                        dates.push({ date: dateStr, slots: available });
                    }
                } catch {
                    // пропускаем дни без расписания
                }
            }
            if (myId === requestId.current) setAvailableDates(dates);
        } finally {
            if (myId === requestId.current) setLoading(false);
        }
    }, []);

    return { availableDates, loading, load, reset };
}