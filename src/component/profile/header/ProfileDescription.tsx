import React from 'react';
import { useParams } from 'react-router-dom';
import type { ProfileTabKey } from '../../../types/profiletypes';
import ProfileNav from './ProfileNav';

const tabTitles: Record<
  ProfileTabKey,
  { title: string; subtitle: string }
> = {
  account: {
    title: 'Account',
    subtitle: 'Manage your profile details and how the app looks.',
  },
  appearance: {
    title: 'Appearance',
    subtitle: 'Manage your profile details and how the app looks.',
  },
};

export const Profiledescription: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();

  const activeTab: ProfileTabKey =
    tab === 'appearance' ? 'appearance' : 'account';
  const currentInfo = tabTitles[activeTab] || tabTitles.account;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <ProfileNav />

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-font m-0 tracking-tight">
          {currentInfo.title}
        </h1>
        <div className="text-sm text-font-secondary mt-1.5">
          {currentInfo.subtitle}
        </div>
      </div>
    </div>
  );
};

export default Profiledescription;
