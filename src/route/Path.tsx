// src/route/Path.tsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CategoriesPage from '../component/categories/page/CategoriesPage';
import ProfilePage from '../component/profile/page/ProfilePage';
import TransactionsPage from '../component/Transactions/page/TransactionsPage';
import DashboardPage from '../component/Dashboard/page/DashboardPage';
import SignInPage from '../auth/SignIn';
import SignUpPage from '../auth/SignUp';
import useProfileStore from '../store(Zustand)/useProfileStore';

const ProfileRedirect: React.FC = () => {
  const activeTab = useProfileStore((s) => s.activeTab);
  return <Navigate to={`/profile/${activeTab}`} replace />;
};

export const Path: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/categories" replace />} />
      <Route path="/categories" element={<CategoriesPage />} />
      <Route path="/profile" element={<ProfileRedirect />} />
      <Route path="/profile/:tab" element={<ProfilePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/transactions" element={<TransactionsPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="*" element={<Navigate to="/categories" replace />} />
    </Routes>
  );
};

export default Path;
