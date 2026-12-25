import { useState } from "react";
import {
  createMedicalStaff,
  deleteMedicalStaff,
  updateMedicalStaff,
  type MedicalStaffInput,
  type Specialist,
} from "@/entities/doctor";
import { useAuth } from "@/features/auth";
import SpecialistsList from "./SpecialistsList.tsx";
import SpecialistsModal from "./SpecialistsModal.tsx";
import { SpecialistEditor } from "./SpecialistEditor.tsx";
import type { SpecialistGroup } from "../model/specialistData.ts";
import { useSpecialists } from "../model/useSpecialists.ts";
import "./SpecialistsModal.css";

const SpecialistsPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const [specialtyId, setSpecialtyId] = useState("");
  const [group, setGroup] = useState<SpecialistGroup>("all");
  const [selectedSpecialist, setSelectedSpecialist] =
    useState<Specialist | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingSpecialist, setEditingSpecialist] =
    useState<Specialist | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [managementError, setManagementError] = useState("");
  const { user } = useAuth();
  const isAdmin = user?.role === "ADMIN";
  const {
    specialists,
    specialties,
    isLoading,
    loadError,
    specialtiesError,
    retry,
  } = useSpecialists(group, search, specialtyId);

  const changeGroup = (nextGroup: SpecialistGroup) => {
    setGroup(nextGroup);
    setSpecialtyId("");
  };

  const handleCreate = () => {
    setManagementError("");
    setEditingSpecialist(null);
    setEditorOpen(true);
  };

  const handleEdit = (specialist: Specialist) => {
    setManagementError("");
    setSelectedSpecialist(null);
    setEditingSpecialist(specialist);
    setEditorOpen(true);
  };

  const handleSave = async (data: MedicalStaffInput) => {
    if (editingSpecialist) {
      await updateMedicalStaff(editingSpecialist.id, data);
    } else {
      await createMedicalStaff(data);
    }
    setGroup(data.staffType === "DOCTOR" ? "doctors" : "nurses");
    setSearch("");
    setSpecialtyId("");
    setEditorOpen(false);
    setEditingSpecialist(null);
    retry();
  };

  const handleDelete = async (specialist: Specialist) => {
    if (
      !window.confirm(
        `Удалить специалиста ${[specialist.lastName, specialist.firstName]
          .filter(Boolean)
          .join(" ")}?`,
      )
    ) {
      return;
    }

    setIsDeleting(true);
    setManagementError("");
    try {
      await deleteMedicalStaff(specialist.id);
      setSelectedSpecialist(null);
      retry();
    } catch (error) {
      setManagementError(
        error instanceof Error ? error.message : "Не удалось удалить специалиста",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <section className="specialists-page">
      <div className="specialists-page__content">
        <SpecialistsList
          specialists={specialists}
          specialties={specialties}
          group={group}
          search={search}
          specialtyId={specialtyId}
          isLoading={isLoading}
          loadError={loadError}
          specialtiesError={specialtiesError}
          isAdmin={isAdmin}
          onSearchChange={setSearch}
          onGroupChange={changeGroup}
          onSpecialtyChange={setSpecialtyId}
          onCreate={handleCreate}
          onSelect={setSelectedSpecialist}
          onRetry={retry}
        />
      </div>
      {selectedSpecialist && (
        <SpecialistsModal
          specialist={selectedSpecialist}
          isAdmin={isAdmin}
          isDeleting={isDeleting}
          managementError={managementError}
          onClose={() => setSelectedSpecialist(null)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
      {editorOpen && isAdmin && (
        <SpecialistEditor
          key={editingSpecialist?.id ?? "new"}
          specialist={editingSpecialist}
          onClose={() => setEditorOpen(false)}
          onSave={handleSave}
        />
      )}
    </section>
  );
};

export default SpecialistsPage;
