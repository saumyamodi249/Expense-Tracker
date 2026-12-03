import React from 'react';
import DashboardNav from './DashboardNav';

export const DashboardHeader: React.FC = () => {
  return (
    <div className="flex flex-col gap-0.5 sm:gap-1 w-full">
      <DashboardNav />

      <div className="pt-0.5">
        <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-font m-0 tracking-tight">
          Dashboard
        </h1>
        <div className="text-[11px] sm:text-xs lg:text-sm text-font-secondary mt-0.5 sm:mt-1">
          Your financial overview at a glance.
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
