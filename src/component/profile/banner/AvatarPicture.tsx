import React from 'react';
import { LuCamera } from 'react-icons/lu';
import { useAvatarPicture } from '../hooks/AvatarPicture';

const AvatarPicture: React.FC = () => {
  const {
    fileInputRef,
    avatarUrl,
    initials,
    name,
    openFilePicker,
    handleFileChange,
  } = useAvatarPicture();

  return (
    <button
      type="button"
      onClick={openFilePicker}
      className="relative flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary/50 bg-primary/15 text-xl font-extrabold text-primary"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={name}
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        initials
      )}
      {!avatarUrl && (
        <div className="pointer-events-none absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-modal-bg text-primary shadow-xs">
          <LuCamera size={11} />
        </div>
      )}
    </button>
  );
};

export default AvatarPicture;
