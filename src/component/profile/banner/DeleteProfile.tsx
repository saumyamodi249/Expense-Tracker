import React from 'react';
import { Button, Modal } from 'antd';
import { LuTrash2 } from 'react-icons/lu';
import { useDeleteProfile } from '../hooks/DeleteProfile';

const DeleteProfile: React.FC = () => {
  const {
    avatarUrl,
    removeModalOpen,
    openRemoveModal,
    closeRemoveModal,
    handleConfirmRemove,
  } = useDeleteProfile();

  if (!avatarUrl) return null;

  return (
    <>
      <Button
        type="text"
        aria-label="Remove picture"
        icon={<LuTrash2 size={18} />}
        onClick={openRemoveModal}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 text-red-500 transition-colors hover:bg-red-500/20"
      />

      <Modal
        open={removeModalOpen}
        onCancel={closeRemoveModal}
        footer={null}
        centered
        closable={false}
        width={400}
        className="theme-modal"
      >
        <div className="flex flex-col items-center text-center py-2">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mb-3">
            <LuTrash2 size={22} />
          </div>

          <h3 className="text-base sm:text-lg font-bold text-font m-0">
            Remove profile picture?
          </h3>
          <p className="text-xs text-font-secondary mt-1.5 mb-5">
            Are you sure you want to remove your picture and revert to initials?
          </p>

          <div className="flex items-center justify-center gap-3 w-full">
            <Button
              type="primary"
              danger
              onClick={handleConfirmRemove}
              className="flex-1 h-auto py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-on-brand bg-error hover:bg-error/90 active:scale-98 transition-all border-none shadow-sm"
            >
              Yes, remove it
            </Button>

            <Button
              type="default"
              onClick={closeRemoveModal}
              className="flex-1 h-auto py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-font bg-background-tertiary hover:bg-border active:scale-98 transition-all border border-border shadow-sm"
            >
              No, keep it
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DeleteProfile;
