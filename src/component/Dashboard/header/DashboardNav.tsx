import React from 'react';

export const DashboardNav: React.FC = () => {
  return (
    <div className="flex items-center gap-1.5 text-xs text-font-tertiary">
      <div className="cursor-default">
        Home
      </div>
      <div>›</div>
      <div className="text-font font-medium">Dashboard</div>
    </div>
  );
};

export default DashboardNav;
