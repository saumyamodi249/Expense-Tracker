
import React, { useState } from 'react';
import { Button } from 'antd';
import { FiRefreshCw } from 'react-icons/fi';
import type { TransactionRefreshProps } from '../../../types/transactiontypes';

const TransactionRefresh: React.FC<TransactionRefreshProps> = ({ onRefresh }) => {
  const [spinning, setSpinning] = useState(false);

  const handleRefresh = () => {
    setSpinning(true);
    onRefresh?.();

    setTimeout(() => setSpinning(false), 450);
  };

  return (
    <Button
      type="text"
      shape="round"
      icon={<FiRefreshCw className={spinning ? 'animate-spin' : ''} />}
      onClick={handleRefresh}
      className="!h-10 !px-4 !text-sm !font-medium !bg-sidebar !text-font hover:!bg-background-secondary !border-none !shadow-none focus-visible:!outline-none"
    >
      Refresh
    </Button>
  );
};

export default TransactionRefresh;
