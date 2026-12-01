import React from 'react';
import { FiMinus, FiTrendingDown, FiTrendingUp } from 'react-icons/fi';
import type { TrendBadgeProps } from '../../types/dashboardtypes';
import { formatTrendPercent } from '../utils/formatDashboard';

export const TrendBadge: React.FC<TrendBadgeProps> = ({ value }) => {
  const colorClass =
    value > 0
      ? 'bg-success/10 text-success border border-success/20'
      : value < 0
        ? 'bg-error/10 text-error border border-error/20'
        : 'bg-background-secondary text-font-secondary border border-border';

  return (
    <div
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${colorClass}`}
    >
      {value > 0 ? (
        <FiTrendingUp className="text-xs" />
      ) : value < 0 ? (
        <FiTrendingDown className="text-xs" />
      ) : (
        <FiMinus className="text-xs" />
      )}
      <div>{formatTrendPercent(value)}</div>
    </div>
  );
};

export default TrendBadge;
