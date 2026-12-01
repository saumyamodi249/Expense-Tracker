import React from 'react';
import type { QuickActionButtonProps } from '../../types/dashboardtypes';

export const QuickActionButton: React.FC<QuickActionButtonProps> = ({
  label,
  icon,
  variant = 'solid',
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${
      variant === 'solid'
        ? 'bg-on-brand text-primary hover:bg-on-brand/90 shadow-sm border-0'
        : 'bg-on-brand/15 text-on-brand border border-on-brand/25 hover:bg-on-brand/25'
    }`}
  >
    {icon && <div className="flex items-center text-base">{icon}</div>}
    <div>{label}</div>
  </button>
);

export default QuickActionButton;
