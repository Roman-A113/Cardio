import { useState, type SubmitEvent } from "react";
import { api } from "@/lib/api";
import type { ProfileFormState } from "./useAccount";

export function useProfileForm(
    initial: ProfileFormState,
    onError: (msg: string) => void,
) {
    const [profile, setProfile] = useState<ProfileFormState>(initial);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    const save = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSaving(true);
        onError("");
        setMessage("");
        try {
            const { user } = await api.updateProfile(profile);
            setProfile({
                firstName: user.firstName ?? "",
                middleName: user.middleName ?? "",
                lastName: user.lastName ?? "",
                phone: user.phone ?? "",
            });
            setMessage("Данные профиля сохранены.");
        } catch (saveError) {
            onError(
                saveError instanceof Error
                    ? saveError.message
                    : "Не удалось сохранить данные профиля",
            );
        } finally {
            setSaving(false);
        }
    };

    return { profile, setProfile, saving, message, save };
}