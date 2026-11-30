import React from 'react';
import TransactionHeader from './header/TransactionHeader';
import TransactionNavbar from './toolbar/TransactionNavbar';
import TransactionList from './transactionslist/TransactionList';

export const TransactionsPage: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 w-full pb-12 font-sans">
      <TransactionHeader />
      <TransactionNavbar />
      <TransactionList />
    </div>
  );
};

export default TransactionsPage;
