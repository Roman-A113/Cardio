import type { DoctorSlot } from "@/entities/appointment/model/types.ts";
import type { AvailableDate } from "../model/useDoctorSchedule.ts";
import { formatDateRu, formatSlotTime } from "../lib/utils.ts";

type Props = {
    days: AvailableDate[];
    selectedDate: string;
    onSelectDate: (date: string) => void;
    onSelectSlot: (slot: DoctorSlot) => void;
};

export function SlotPicker({ days, selectedDate, onSelectDate, onSelectSlot }: Props) {
    return (
        <div className="schedule-grid">
            {days.map((day) => (
                <div key={day.date} className="date-block">
                    <div className="date-header">
                        <button
                            type="button"
                            onClick={() => onSelectDate(day.date)}
                            className={`date-btn ${selectedDate === day.date ? "selected" : ""}`}
                        >
                            {formatDateRu(day.date)}
                        </button>
                    </div>
                    <div className="slots-row">
                        {day.slots.map((slot) => (
                            <button
                                key={slot.start}
                                type="button"
                                onClick={() => onSelectSlot(slot)}
                                className="slot-btn"
                            >
                                {formatSlotTime(slot.start)}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}