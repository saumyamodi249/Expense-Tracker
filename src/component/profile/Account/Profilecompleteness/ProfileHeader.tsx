import React from 'react';
import type { ProfileHeaderProps } from '../../../../types/profiletypes';

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ statusText }) => (
  <div className="mb-2.5 lg:mb-3 border-b border-border/60 pb-2 lg:pb-2.5">
    <div className="text-base sm:text-lg xl:text-xl font-bold text-font">Profile completeness</div>
    <div className="mt-0.5 text-[11px] lg:text-xs text-font/60">{statusText}</div>
  </div>
);

export default ProfileHeader;
