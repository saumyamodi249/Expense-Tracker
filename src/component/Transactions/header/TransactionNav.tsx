import React from 'react';

export const TransactionNav: React.FC = () => {
  return (
    <div className="flex items-center gap-1.5 text-xs text-font-tertiary">
      <div>Home</div>
      <div>›</div>
      <div className="text-font font-medium">Transactions</div>
    </div>
  );
};

export default TransactionNav;
