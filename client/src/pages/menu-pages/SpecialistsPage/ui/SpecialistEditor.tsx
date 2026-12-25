import { useEffect, useState, type FormEvent } from "react";
import {
  getDepartments,
  getSpecialties,
  type MedicalStaffInput,
  type Specialist,
} from "@/entities/doctor";

type Props = {
  specialist: Specialist | null;
  onClose: () => void;
  onSave: (data: MedicalStaffInput) => Promise<void>;
};

type EditorState = MedicalStaffInput;

const createEmptyForm = (specialist: Specialist | null): EditorState => ({
  staffType:
    specialist?.staffType ??
    (specialist?.group === "Средний медицинский персонал" ? "NURSE" : "DOCTOR"),
  lastName: specialist?.lastName ?? "",
  firstName: specialist?.firstName ?? "",
  middleName: specialist?.middleName ?? "",
  employmentType:
    specialist?.employmentType ??
    (specialist?.workType === "Совместитель" ? "PART_TIME" : "MAIN"),
  position: specialist?.position ?? "",
  education: specialist?.education ?? "",
  certificate: specialist?.certificate ?? "",
  category: specialist?.category ?? "",
  experienceYears: specialist?.experienceYears ?? null,
  photoUrl: specialist?.photoUrl ?? "",
  specialtyId: specialist?.specialtyId ?? null,
  departmentId: specialist?.departmentId ?? null,
});

export function SpecialistEditor({ specialist, onClose, onSave }: Props) {
  const [form, setForm] = useState(() => createEmptyForm(specialist));
  const [specialties, setSpecialties] = useState<{ id: number; name: string }[]>([]);
  const [departments, setDepartments] = useState<{ id: number; name: string }[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void Promise.all([getSpecialties("ALL"), getDepartments()])
      .then(([loadedSpecialties, loadedDepartments]) => {
        if (!active) return;
        setSpecialties(loadedSpecialties);
        setDepartments(loadedDepartments);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Не удалось загрузить специальности и подразделения",
          );
        }
      })
      .finally(() => {
        if (active) setLoadingOptions(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSave(form);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Не удалось сохранить специалиста",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="specialists-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !saving) onClose();
    }}>
      <section
        className="specialists-modal specialists-modal--editor"
        role="dialog"
        aria-modal="true"
        aria-labelledby="specialist-editor-title"
      >
        <button
          className="specialists-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          disabled={saving}
        >
          &times;
        </button>
        <div className="specialists-modal__content">
          <h2 id="specialist-editor-title">
            {specialist ? "Редактировать специалиста" : "Добавить специалиста"}
          </h2>
          <form className="specialist-editor" onSubmit={submit}>
            <label>
              Категория специалиста
              <select
                value={form.staffType}
                onChange={(event) => {
                  const staffType = event.target.value;
                  if (staffType === "DOCTOR" || staffType === "NURSE") {
                    setForm({ ...form, staffType });
                  }
                }}
              >
                <option value="DOCTOR">Врач</option>
                <option value="NURSE">Средний медицинский персонал</option>
              </select>
            </label>
            <label>
              Фамилия*
              <input
                value={form.lastName}
                onChange={(event) => setForm({ ...form, lastName: event.target.value })}
                maxLength={100}
                required
              />
            </label>
            <label>
              Имя*
              <input
                value={form.firstName}
                onChange={(event) => setForm({ ...form, firstName: event.target.value })}
                maxLength={100}
                required
              />
            </label>
            <label>
              Отчество
              <input
                value={form.middleName}
                onChange={(event) => setForm({ ...form, middleName: event.target.value })}
                maxLength={100}
              />
            </label>
            <label>
              Вид работы
              <select
                value={form.employmentType}
                onChange={(event) => {
                  const employmentType = event.target.value;
                  if (employmentType === "MAIN" || employmentType === "PART_TIME") {
                    setForm({ ...form, employmentType });
                  }
                }}
              >
                <option value="MAIN">Основной</option>
                <option value="PART_TIME">Совместитель</option>
              </select>
            </label>
            <label>
              Должность*
              <input
                value={form.position}
                onChange={(event) => setForm({ ...form, position: event.target.value })}
                maxLength={255}
                required
              />
            </label>
            <label>
              Специальность
              <select
                value={form.specialtyId ?? ""}
                onChange={(event) =>
                  setForm({
                    ...form,
                    specialtyId: event.target.value ? Number(event.target.value) : null,
                  })
                }
                disabled={loadingOptions}
              >
                <option value="">Не указана</option>
                {specialties.map((specialty) => (
                  <option key={specialty.id} value={specialty.id}>
                    {specialty.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Подразделение
              <select
                value={form.departmentId ?? ""}
                onChange={(event) =>
                  setForm({
                    ...form,
                    departmentId: event.target.value ? Number(event.target.value) : null,
                  })
                }
                disabled={loadingOptions}
              >
                <option value="">Не указано</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Стаж (лет)
              <input
                type="number"
                min={0}
                max={100}
                value={form.experienceYears ?? ""}
                onChange={(event) =>
                  setForm({
                    ...form,
                    experienceYears: event.target.value
                      ? Number(event.target.value)
                      : null,
                  })
                }
              />
            </label>
            <label>
              Образование
              <textarea
                value={form.education}
                onChange={(event) => setForm({ ...form, education: event.target.value })}
              />
            </label>
            <label>
              Сертификат
              <textarea
                value={form.certificate}
                onChange={(event) => setForm({ ...form, certificate: event.target.value })}
              />
            </label>
            <label>
              Категория
              <textarea
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
              />
            </label>
            {error && <p className="specialists-message--error" role="alert">{error}</p>}
            <div className="specialist-editor__actions">
              <button type="button" onClick={onClose} disabled={saving}>
                Отмена
              </button>
              <button type="submit" disabled={saving || loadingOptions}>
                {saving ? "Сохраняем…" : "Сохранить"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
