import React, { useEffect, useMemo } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useCategoryStore } from '../../../store(Zustand)/useCategoryStore';
import useProfileStore from '../../../store(Zustand)/useProfileStore';
import { applyAccentColor, setThemePreference } from '../../../themeprovide/theme';
import type {
  AccountFormValues,
  AccountSettings,
  AppearanceSettings,
  ProfileTabKey,
} from '../../../types/profiletypes';
import Account from '../Account/Account';
import Appearance from '../Appearance/Appearance';
import ProfileDescription from '../header/ProfileDescription';
import BannerCard from '../banner/BannerCard';

const toFormValues = (account: AccountSettings): AccountFormValues => ({
  firstName: account.firstName || '',
  lastName: account.lastName || '',
  email: account.email || '',
  age: account.age != null ? String(account.age) : '',
  dateOfBirth: account.dateOfBirth || '',
  currency: account.currency || 'USD',
  timezone: account.timezone || 'GMT+05:30',
});

const ProfilePage: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();

  const account = useProfileStore((s) => s.account);
  const appearance = useProfileStore((s) => s.appearance);
  const savedActiveTab = useProfileStore((s) => s.activeTab);
  const updateAccount = useProfileStore((s) => s.updateAccount);
  const updateAppearance = useProfileStore((s) => s.updateAppearance);
  const setActiveTab = useProfileStore((s) => s.setActiveTab);
  const convertAllAmounts = useCategoryStore((s) => s.convertAllAmounts);

  useEffect(() => {
    if (tab === 'account' || tab === 'appearance') {
      setActiveTab(tab);
    }
  }, [tab, setActiveTab]);

  const formValues = useMemo(() => toFormValues(account), [account]);

  const handleAccountChange = <K extends keyof AccountFormValues>(
    key: K,
    value: AccountFormValues[K]
  ) => {
    if (key === 'age') {
      updateAccount({ age: value ? Number(value) : null });
      return;
    }
    if (key === 'dateOfBirth') {
      updateAccount({ dateOfBirth: value || null });
      return;
    }
    if (key === 'currency') {
      const prevCurrency = account.currency || 'USD';
      const nextCurrency = String(value);
      if (prevCurrency !== nextCurrency) {
        convertAllAmounts(prevCurrency, nextCurrency);
      }
      updateAccount({ currency: nextCurrency });
      return;
    }
    updateAccount({ [key]: value });
  };

  const handleAppearanceChange = <K extends keyof AppearanceSettings>(
    key: K,
    value: AppearanceSettings[K]
  ) => {
    updateAppearance({ [key]: value });
    if (key === 'theme') {
      setThemePreference(value as AppearanceSettings['theme']);
    }
    if (key === 'accent') {
      applyAccentColor(value as string);
    }
  };

  if (tab && tab !== 'account' && tab !== 'appearance') {
    return <Navigate to={`/profile/${savedActiveTab}`} replace />;
  }

  const activeTab: ProfileTabKey =
    tab === 'appearance' ? 'appearance' : tab === 'account' ? 'account' : savedActiveTab;

  return (
    <div className="flex flex-col gap-6 w-full pb-12 font-sans">
      <ProfileDescription />

      <BannerCard />

      <div className="w-full">
        {activeTab === 'account' ? (
          <Account values={formValues} onChange={handleAccountChange} />
        ) : (
          <Appearance
            values={appearance}
            onChange={handleAppearanceChange}
          />
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
