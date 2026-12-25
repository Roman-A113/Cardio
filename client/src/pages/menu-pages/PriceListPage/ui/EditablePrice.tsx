import { useState, type FormEvent } from "react";
import { formatPrice } from "../lib/formatPrice";

type Props = {
  id: string;
  name: string;
  price: number | null;
  isAdmin: boolean;
  onSave: (id: string, price: number | null) => Promise<void>;
};

export function EditablePrice({ id, name, price, isAdmin, onSave }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(price?.toString() ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedPrice = draft.trim();
    const nextPrice = trimmedPrice === "" ? null : Number(trimmedPrice);
    if (
      nextPrice !== null &&
      (!Number.isFinite(nextPrice) || nextPrice < 0 || nextPrice > 9_999_999_999.99)
    ) {
      setError("Введите цену от 0 до 9 999 999 999,99");
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSave(id, nextPrice);
      setEditing(false);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Не удалось сохранить цену",
      );
    } finally {
      setSaving(false);
    }
  };

  if (!isAdmin) {
    return <>{formatPrice(price)}</>;
  }

  return (
    <div className="editable-price">
      {!editing ? (
        <div className="editable-price__display">
          <span>{formatPrice(price)}</span>
          <button
            type="button"
            className="editable-price__button"
            onClick={() => {
              setDraft(price?.toString() ?? "");
              setError("");
              setEditing(true);
            }}
            aria-label={`Изменить цену: ${name}`}
          >
            Изменить
          </button>
        </div>
      ) : (
        <form className="editable-price__form" onSubmit={submit}>
          <label className="editable-price__input-label">
            <input
              type="number"
              aria-label={`Цена для «${name}»`}
              min="0"
              max="9999999999.99"
              step="0.01"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={saving}
              autoFocus
            />
          </label>
          <div className="editable-price__actions">
            <button type="submit" disabled={saving}>
              {saving ? "…" : "Сохранить"}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setError("");
              }}
              disabled={saving}
            >
              Отмена
            </button>
          </div>
          {error && <span className="editable-price__error" role="alert">{error}</span>}
        </form>
      )}
    </div>
  );
}
