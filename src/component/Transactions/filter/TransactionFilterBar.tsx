import React from 'react';
import { Button, Card, Select } from 'antd';
import type { TransactionFilterBarProps } from '../../../types/transactiontypes';
import { useCategoryStore } from '../../categories/store(Zustand)/useCategoryStore';

const METHOD_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Card', value: 'Card' },
  { label: 'Wallet', value: 'Wallet' },
  { label: 'Bank Transfer', value: 'Bank Transfer' },
  { label: 'Cash', value: 'Cash' },
];

export const TransactionFilterBar: React.FC<TransactionFilterBarProps> = ({
  values,
  onChange,
  onClear,
}) => {
  const categories = useCategoryStore((s) => s.categories);
  const hasActiveFilters = Object.values(values).some((v) => v !== 'all');

  const categoryOptions = [
    { label: 'All', value: 'all' },
    ...categories.map((c) => ({ label: c.name, value: c.id })),
  ];

  return (
    <Card size="small" className="!rounded-2xl !bg-sidebar !border-border w-full">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex-1 min-w-[160px]">
          <div className="text-[18px] font-medium text-font-secondary mb-1.5">
            Category
          </div>
          <Select
            className="w-full"
            value={values.category}
            onChange={(val) => onChange('category', val)}
            options={categoryOptions}
          />
        </div>

        <div className="flex-1 min-w-[160px]">
          <div className="text-[18px] font-medium text-font-secondary mb-1.5">
            Method
          </div>
          <Select
            className="w-full"
            value={values.method}
            onChange={(val) => onChange('method', val)}
            options={METHOD_OPTIONS}
          />
        </div>

        <Button
          type="primary"
          danger
          shape="round"
          disabled={!hasActiveFilters}
          onClick={onClear}
          className="!py-5 !px-6 !text-xs !font-semibold !bg-red-700  !text-white !border-none disabled:!opacity-40 cursor-pointer"
        >
          Clear filters
        </Button>
      </div>
    </Card>
  );
};

export default TransactionFilterBar;
