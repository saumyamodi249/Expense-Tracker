import React from 'react';
import { LuCheck } from 'react-icons/lu';
import type { ProfileCompletionListProps } from '../../../../types/profiletypes';

const ProfileCompletionList: React.FC<ProfileCompletionListProps> = ({
  items,
}) => (
  <div className="grid w-full gap-2">
    {items.map((item) => (
      <div
        key={item.label}
        className={`flex items-center gap-2 text-sm ${
          item.done ? 'text-font' : 'text-font/50'
        }`}
      >
        <div
          className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
            item.done
              ? 'border-primary bg-primary text-on-brand'
              : 'border-border'
          }`}
        >
          <LuCheck size={10} />
        </div>
        <div>{item.label}</div>
      </div>
    ))}
  </div>
);

export default ProfileCompletionList;
