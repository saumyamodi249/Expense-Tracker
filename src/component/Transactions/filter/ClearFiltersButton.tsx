import React from 'react';
import { Button } from 'antd';
import type { ClearFiltersButtonProps } from '../../../types/transactiontypes';

export const ClearFiltersButton: React.FC<ClearFiltersButtonProps> = ({
  disabled,
  onClear,
}) => {
  return (
    <Button
      type="primary"
      danger
      shape="round"
      disabled={disabled}
      onClick={onClear}
      className="!h-[42px] !px-5 !text-xs !font-semibold !bg-red-600 hover:!bg-red-700 !text-white !border-none disabled:!bg-background-secondary disabled:!text-font-tertiary cursor-pointer"
    >
      Clear filters
    </Button>
  );
};

export default ClearFiltersButton;
