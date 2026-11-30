import React, { useState } from 'react';
import { Card } from 'antd';
import type { TransactionFilterBarProps } from '../../../types/transactiontypes';
import CategoryFilterSelect from './CategoryFilterSelect';
import ClearFiltersButton from './ClearFiltersButton';
import DateRangeFilter from './DateRangeFilter';
import MethodFilterSelect from './MethodFilterSelect';

export const TransactionFilterBar: React.FC<TransactionFilterBarProps> = ({
  values,
  onChange,
  onClear,
}) => {
  const [resetKey, setResetKey] = useState(0);

  const hasActiveFilters =
    values.category !== 'all' ||
    values.method !== 'all' ||
    values.dateRange !== null;

  const handleClear = () => {
    setResetKey((k) => k + 1);
    onClear();
  };

  return (
    <Card size="small" className="!rounded-2xl !bg-sidebar !border-border w-full">
      <div className="flex flex-wrap items-end gap-4">
        <CategoryFilterSelect
          value={values.category}
          onChange={(val) => onChange('category', val)}
        />

        <DateRangeFilter
          resetKey={resetKey}
          onChange={(range) => onChange('dateRange', range)}
        />
        
        <MethodFilterSelect
          value={values.method}
          onChange={(val) => onChange('method', val)}
        />



        <ClearFiltersButton
          disabled={!hasActiveFilters}
          onClear={handleClear}
        />
      </div>
    </Card>
  );
};

export default TransactionFilterBar;
