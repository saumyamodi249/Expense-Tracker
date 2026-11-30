import React from 'react';
import TransactionHeader from './header/TransactionHeader';
import TransactionNavbar from './navbar/TransactionNavbar';

export const Transaction: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 w-full pb-12 font-sans">
      <TransactionHeader />
      <TransactionNavbar />
    </div>
  );
};

export default Transaction;
