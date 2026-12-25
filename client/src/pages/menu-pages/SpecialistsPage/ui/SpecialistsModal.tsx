import { useEffect } from "react";
import type { Specialist } from "@/entities/doctor/model/types.ts";
import SpecialistProfile from "./SpecialistProfile.tsx";

interface SpecialistsModalProps {
  specialist: Specialist;
  isAdmin: boolean;
  isDeleting: boolean;
  managementError: string;
  onClose: () => void;
  onEdit: (specialist: Specialist) => void;
  onDelete: (specialist: Specialist) => void;
}

const SpecialistsModal: React.FC<SpecialistsModalProps> = ({
  specialist,
  isAdmin,
  isDeleting,
  managementError,
  onClose,
  onEdit,
  onDelete,
}) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="specialists-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="specialists-modal specialists-modal--profile"
        role="dialog"
        aria-modal="true"
        aria-labelledby="specialists-modal-title"
      >
        <button
          className="specialists-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
        >
          &times;
        </button>
        <div className="specialists-modal__content">
          <SpecialistProfile specialist={specialist} />
          {isAdmin && (
            <div className="specialist-admin-actions">
              {managementError && (
                <p className="specialists-message--error" role="alert">
                  {managementError}
                </p>
              )}
              <button type="button" onClick={() => onEdit(specialist)}>
                Редактировать
              </button>
              <button
                type="button"
                onClick={() => onDelete(specialist)}
                disabled={isDeleting}
              >
                {isDeleting ? "Удаляем…" : "Удалить"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SpecialistsModal;
