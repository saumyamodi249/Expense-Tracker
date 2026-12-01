import React, { useState } from 'react';
import { message } from 'antd';
import type {
  FilterValues,
  TransactionRow,
} from '../../../types/transactiontypes';
import { useCategoryStore } from '../../categories/store(Zustand)/useCategoryStore';
import TransactionHeader from '../header/TransactionHeader';
import DeleteTransactionModal from '../modals/DeleteTransactionModal';
import TransactionFormModal from '../modals/TransactionFormModal';
import TransactionReceiptModal from '../modals/TransactionReceiptModal';
import TransactionsTable from '../table/TransactionsTable';
import TransactionNavbar from '../toolbar/TransactionNavbar';

const INITIAL_FILTERS: FilterValues = {
  category: 'all',
  method: 'all',
  dateRange: null,
};

export const TransactionsPage: React.FC = () => {
  const deleteTransaction = useCategoryStore((s) => s.deleteTransaction);

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FilterValues>(INITIAL_FILTERS);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<TransactionRow | null>(null);
  const [receiptTx, setReceiptTx] = useState<TransactionRow | null>(null);
  const [deletingTx, setDeletingTx] = useState<TransactionRow | null>(null);

  const handleOpenAdd = () => {
    setEditingTx(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (tx: TransactionRow) => {
    setEditingTx(tx);
    setFormOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deletingTx) return;
    deleteTransaction(deletingTx.id);
    message.success('Transaction deleted');
    setDeletingTx(null);
  };

  return (
    <div className="flex flex-col gap-4 w-full pb-12 font-sans">
      <TransactionHeader />

      <TransactionNavbar
        search={search}
        onSearchChange={setSearch}
        filters={filters}
        onFiltersChange={setFilters}
        onRefresh={() => useCategoryStore.persist.rehydrate()}
        onAddClick={handleOpenAdd}
      />

      <TransactionsTable
        search={search}
        filters={filters}
        onView={setReceiptTx}
        onEdit={handleOpenEdit}
        onDelete={setDeletingTx}
      />

      <TransactionFormModal
        open={formOpen}
        editingTransaction={editingTx}
        onClose={() => {
          setFormOpen(false);
          setEditingTx(null);
        }}
      />

      <TransactionReceiptModal
        transaction={receiptTx}
        onClose={() => setReceiptTx(null)}
        onEdit={(item) => {
          setReceiptTx(null);
          handleOpenEdit(item);
        }}
      />

      <DeleteTransactionModal
        transaction={deletingTx}
        onCancel={() => setDeletingTx(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default TransactionsPage;
