import React from 'react';
import TransactionNav from './TransactionNav';

export const TransactionHeader: React.FC = () => {
  return (
    <div className="flex flex-col gap-1.5">
      <TransactionNav />
  <div className="flex items-start sm:items-center justify-between gap-4 pt-1 w-full">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-font m-0 tracking-tight">
            Transactions
          </h1>
          <p className="text-xs sm:text-sm text-font-secondary mt-1 mb-0">
             Every movement in and out of your accounts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransactionHeader;
