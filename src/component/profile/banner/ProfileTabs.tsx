import React from 'react';
import { useProfileTabs } from '../hooks/ProfileTabs';

const ProfileTabs: React.FC = () => {
  const { tabs, activeTab, onTabChange } = useProfileTabs();

  return (
    <div
      role="tablist"
      className="relative inline-grid w-full max-w-full sm:w-fit grid-cols-2 rounded-xl border border-border bg-background p-1"
    >
      <div
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-primary shadow-md transition-transform duration-300 ${
          activeTab === 'appearance' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`relative z-10 cursor-pointer rounded-lg px-3 sm:px-6 py-2 text-xs sm:text-sm font-semibold transition-colors border-0 bg-transparent truncate ${
            activeTab === tab.key
              ? 'text-on-brand'
              : 'text-font/60 hover:text-font'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default ProfileTabs;
