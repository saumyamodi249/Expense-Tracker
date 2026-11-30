
import React from 'react';
import { Badge, Button } from 'antd';
import { FiSliders } from 'react-icons/fi';
import type { TransactionFilterProps } from '../../../types/transactiontypes';

export const TransactionFilter: React.FC<TransactionFilterProps> = ({
  active = false,
  activeCount = 0,
  onClick,
}) => {
  return (
    <Badge count={activeCount} offset={[-4, 4]}>
      <Button
        type="text"
        shape="round"
        icon={<FiSliders size={15} />}
        onClick={onClick}
        className={`!h-auto !py-2 !px-4 !text-sm !font-medium !border-none !shadow-none focus-visible:!outline-none !flex !items-center !gap-2 cursor-pointer ${active || activeCount > 0
            ? '!bg-background-secondary !text-font'
            : '!bg-sidebar !text-font hover:!bg-background-secondary'
          }`}
      >
        Filters
      </Button>
    </Badge>
  );
};

export default TransactionFilter;
