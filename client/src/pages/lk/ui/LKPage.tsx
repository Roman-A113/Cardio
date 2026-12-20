import { useAccount } from "../model/useAccount.ts";
import { ProfileSection } from "./ProfileSection.tsx";
import { AppointmentsTable } from "./AppointmentsTable.tsx";
import "./LKPage.css";

export default function LKPage() {
  const {
    appointments,
    email,
    initialProfile,
    loading,
    error,
    loggingOut,
    logout,
    setError,
  } = useAccount();

  if (loading) return <div className="lk-page">Загрузка личного кабинета…</div>;

  return (
      <section className="lk-page">
        <div className="lk-page__header">
          <div>
            <h2>Личный кабинет</h2>
            <p>{email}</p>
          </div>
          <button
              className="lk-page__logout"
              type="button"
              onClick={logout}
              disabled={loggingOut}
          >
            {loggingOut ? "Выходим…" : "Выйти"}
          </button>
        </div>
        {error && (
            <p className="lk-page__error" role="alert">
              {error}
            </p>
        )}
        <ProfileSection initial={initialProfile} onError={setError} />
        <AppointmentsTable appointments={appointments} />
      </section>
  );
}