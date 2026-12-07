import React, { useEffect } from 'react';
import { useUser } from '@clerk/react';
import Path from '../route/Path';
import { MainLayout } from './layout/MainLayout';
import { syncProfileUser } from '../store(Zustand)/useProfileStore';
import { syncCategoryUser, useCategoryStore } from '../store(Zustand)/useCategoryStore';

const Main: React.FC = () => {
  const { user } = useUser();

  useEffect(() => {
    if (!user?.id) return;
    syncCategoryUser(user.id);
    if (useCategoryStore.getState().categories.length === 0) {
      useCategoryStore.getState().openAddModal();
    }
    syncProfileUser({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      username: user.username,
      email: user.primaryEmailAddress?.emailAddress,
    });
  }, [user?.id, user?.firstName, user?.lastName, user?.fullName, user?.username, user?.primaryEmailAddress?.emailAddress]);

  return (
    <MainLayout>
      <Path />
    </MainLayout>
  );
};

export default Main;
