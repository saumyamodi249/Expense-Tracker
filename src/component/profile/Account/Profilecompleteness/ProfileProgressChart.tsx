import React from 'react';
import { Pie, PieChart } from 'recharts';
import type { ProfileProgressProps } from '../../../../types/profiletypes';

const ProfileProgressChart: React.FC<ProfileProgressProps> = ({ percent }) => {
  const chartData = [
    { name: 'Completed', value: percent, fill: 'var(--theme-color-primary)' },
    {
      name: 'Remaining',
      value: 100 - percent,
      fill: 'var(--theme-color-border)',
    },
  ];

  return (
    <div className="relative my-auto h-52 w-52 shrink-0 self-center">
      <PieChart width={208} height={208}>
        <Pie
          data={chartData}
          dataKey="value"
          cx="50%"
          cy="50%"
          startAngle={90}
          endAngle={-270}
          innerRadius="80%"
          outerRadius="100%"
          cornerRadius="50%"
          paddingAngle={percent > 0 && percent < 100 ? 5 : 0}
          stroke="none"
          isAnimationActive
        />
      </PieChart>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-3xl font-bold tabular-nums text-font">
        {percent}%
      </div>
    </div>
  );
};

export default ProfileProgressChart;
