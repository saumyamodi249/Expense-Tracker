import React from 'react';
import type { ProfileCompletenessProps } from '../../../../types/profiletypes';
import { calcProfileCompleteness } from '../../utils/profileCalculations';
import ProfileCompletionList from './ProfileCompletionList';
import ProfileHeader from './ProfileHeader';
import ProfileProgressChart from './ProfileProgressChart';

const ProfileCompleteness: React.FC<ProfileCompletenessProps> = ({
  values,
}) => {
  const { items, percent, statusText } = calcProfileCompleteness(values);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-modal-bg p-3.5 sm:p-4 lg:p-5">
      <ProfileHeader statusText={statusText} />
      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-stretch lg:justify-between lg:gap-4">
        <ProfileProgressChart percent={percent} />
        <ProfileCompletionList items={items} />
      </div>
    </div>
  );
};

export default ProfileCompleteness;
