export const formatAppointmentDate = (iso: string) =>
    new Date(iso).toLocaleDateString("ru-RU");

export const formatAppointmentTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
    });

export const statusLabel: Record<string, string> = {
    PENDING: "Ожидает подтверждения",
    CONFIRMED: "Подтверждена",
    CANCELLED: "Отменена",
    COMPLETED: "Завершена",
};