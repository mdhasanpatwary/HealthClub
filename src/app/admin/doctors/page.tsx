"use client";

import { useAdminDoctors } from "../hooks/useAdminDoctors";
import { DoctorsTab } from "../components/DoctorsTab";
import { DoctorDialog, type DoctorFormData } from "../components/DoctorDialog";

export default function AdminDoctorsPage() {
  const {
    loading,
    doctors,
    totalItems,
    totalPages,
    page,
    setPage,
    pageSize,
    setPageSize,
    doctorSearch,
    setDoctorSearch,
    statusFilter,
    setStatusFilter,
    pendingCount,
    uniqueDoctorsCount,
    duplicateCount,
    revalidating,
    handleRevalidateDirectory,
    processingId,
    isDoctorOpen,
    setIsDoctorOpen,
    editingDoctor,
    newDoctor,
    setNewDoctor,
    handleOpenNewDoctor,
    handleEditDoctor,
    handleSaveDoctor,
    handleApproveDoctor,
    handleDeleteDoctor,
  } = useAdminDoctors();

  const onSave = async (data: DoctorFormData) => {
    await handleSaveDoctor(data);
    window.dispatchEvent(new Event("admin-data-change"));
  };

  const onDelete = async (id: string, name: string) => {
    await handleDeleteDoctor(id, name);
    window.dispatchEvent(new Event("admin-data-change"));
  };

  const onApprove = async (id: string, name: string) => {
    await handleApproveDoctor(id, name);
    window.dispatchEvent(new Event("admin-data-change"));
  };

  return (
    <div className="space-y-6">
      <DoctorsTab
        doctors={doctors}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setPage(1);
        }}
        doctorSearch={doctorSearch}
        setDoctorSearch={setDoctorSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        pendingCount={pendingCount}
        uniqueDoctorsCount={uniqueDoctorsCount}
        duplicateCount={duplicateCount}
        revalidating={revalidating}
        onRevalidate={handleRevalidateDirectory}
        onApprove={onApprove}
        processingId={processingId}
        onNewDoctorClick={handleOpenNewDoctor}
        onEditClick={handleEditDoctor}
        onDeleteClick={onDelete}
        loading={loading}
      />


      {isDoctorOpen && (
        <DoctorDialog
          isOpen={isDoctorOpen}
          onClose={() => setIsDoctorOpen(false)}
          editingDoctor={editingDoctor}
          newDoctor={newDoctor}
          setNewDoctor={setNewDoctor}
          onSubmit={onSave}
        />
      )}
    </div>
  );
}
