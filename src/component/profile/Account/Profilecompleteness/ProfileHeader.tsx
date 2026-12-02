import React from 'react';
import type { ProfileHeaderProps } from '../../../../types/profiletypes';

const ProfileHeader: React.FC<ProfileHeaderProps> = ({ statusText }) => (
  <div>
    <div className="text-xl font-bold text-font">Profile completeness</div>
    <div className="mb-5 text-xs text-font/60">{statusText}</div>
  </div>
);

export default ProfileHeader;
