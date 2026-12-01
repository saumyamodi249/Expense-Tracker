import React from 'react';
import DashboardHeader from '../header/DashboardHeader';

export const DashboardPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 w-full pb-12 font-sans">
      <DashboardHeader />
    </div>
  );
};

export default DashboardPage;
