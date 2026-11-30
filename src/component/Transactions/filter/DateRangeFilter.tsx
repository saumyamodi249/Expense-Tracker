import React from 'react';
import { DatePicker } from 'antd';
import type { DateRangeFilterProps } from '../../../types/transactiontypes';

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  resetKey,
  onChange,
}) => {
  return (
    <div className="flex-1 min-w-[160px]">
      <div className="text-xs font-medium text-font-secondary mb-1.5">
        Date Range
      </div>
      <DatePicker.RangePicker
        key={resetKey}
        className="w-full"
        onChange={(_dates, dateStrings) => {
          if (dateStrings[0] && dateStrings[1]) {
            onChange([dateStrings[0], dateStrings[1]]);
          } else {
            onChange(null);
          }
        }}
      />
    </div>
  );
};

export default DateRangeFilter;
