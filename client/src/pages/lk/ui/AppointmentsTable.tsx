import type { Appointment } from "@/entities/appointment/model/types.ts";
import {
    formatAppointmentDate,
    formatAppointmentTime,
    statusLabel,
} from "../lib/format.ts";

type Props = {
    appointments: Appointment[];
};

export function AppointmentsTable({ appointments }: Props) {
    return (
        <>
            <h3>Мои записи</h3>
            {appointments.length === 0 ? (
                <p>Записей нет.</p>
            ) : (
                <table>
                    <thead>
                    <tr>
                        <th>Дата</th>
                        <th>Время</th>
                        <th>Врач</th>
                        <th>Услуга</th>
                        <th>Тип</th>
                        <th>Статус</th>
                    </tr>
                    </thead>
                    <tbody>
                    {appointments.map((a) => (
                        <tr key={a.id}>
                            <td>{formatAppointmentDate(a.scheduledAt)}</td>
                            <td>{formatAppointmentTime(a.scheduledAt)}</td>
                            <td>{a.staff.fullName}</td>
                            <td>{a.service?.name ?? "—"}</td>
                            <td>{a.type === "PAID" ? "Платно" : "ОМС"}</td>
                            <td>{statusLabel[a.status]}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </>
    );
}