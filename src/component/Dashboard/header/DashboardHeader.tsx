import React from 'react';
import DashboardNav from './DashboardNav';

export const DashboardHeader: React.FC = () => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <DashboardNav />

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-font m-0 tracking-tight">
          Dashboard
        </h1>
        <div className="text-sm text-font-secondary mt-1.5">
          Your financial overview at a glance.
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
