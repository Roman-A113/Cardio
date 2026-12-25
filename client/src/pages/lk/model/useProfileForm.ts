import { useState, type SubmitEvent } from "react";
import type { ProfileFormState } from "./useAccount.ts";
import {updateProfile} from "@/entities/user";
import { useAuth } from "@/features/auth";

export function useProfileForm(
    initial: ProfileFormState,
    onError: (msg: string) => void,
) {
    const {updateUser} = useAuth();
    const [profile, setProfile] = useState<ProfileFormState>(initial);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    const save = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSaving(true);
        onError("");
        setMessage("");
        try {
            const { user } = await updateProfile(profile);
            updateUser(user);
            setProfile({
                firstName: user.firstName ?? "",
                middleName: user.middleName ?? "",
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
