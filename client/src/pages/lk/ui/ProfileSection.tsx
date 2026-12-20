import { useProfileForm } from "../model/useProfileForm.ts";
import type { ProfileFormState } from "../model/useAccount.ts";

type Props = {
    initial: ProfileFormState;
    onError: (msg: string) => void;
};

export function ProfileSection({ initial, onError }: Props) {
    const { profile, setProfile, saving, message, save } = useProfileForm(initial, onError);

    return (
        <section className="lk-page__profile">
            <h3>Данные профиля</h3>
            <form onSubmit={save}>
                <label>
                    Фамилия
                    <input
                        type="text"
                        autoComplete="family-name"
                        maxLength={100}
                        value={profile.lastName}
                        onChange={(event) =>
                            setProfile({ ...profile, lastName: event.target.value })
                        }
                    />
                </label>
                <label>
                    Имя
                    <input
                        type="text"
                        autoComplete="given-name"
                        maxLength={100}
                        value={profile.firstName}
                        onChange={(event) =>
                            setProfile({ ...profile, firstName: event.target.value })
                        }
                    />
                </label>
                <label>
                    Отчество
                    <input
                        type="text"
                        maxLength={100}
                        value={profile.middleName}
                        onChange={(event) =>
                            setProfile({ ...profile, middleName: event.target.value })
                        }
                    />
                </label>
                <label>
                    Номер телефона
                    <input
                        type="tel"
                        autoComplete="tel"
                        maxLength={32}
                        value={profile.phone}
                        onChange={(event) =>
                            setProfile({ ...profile, phone: event.target.value })
                        }
                    />
                </label>
                <button type="submit" disabled={saving}>
                    {saving ? "Сохраняем…" : "Сохранить данные"}
                </button>
            </form>
            {message && (
                <p className="lk-page__success" role="status">
                    {message}
                </p>
            )}
        </section>
    );
}