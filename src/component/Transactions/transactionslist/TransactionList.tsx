import React, { useMemo, useState } from 'react';
import { Button, Empty, Pagination, Table, Tooltip, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
  FiTrash2,
} from 'react-icons/fi';
import type {
  TransactionListProps,
  TransactionRow,
} from '../../../types/transactiontypes';
import { useCategoryStore } from '../../categories/store(Zustand)/useCategoryStore';
import { formatCurrency } from '../../categories/utils/categoryCalculations';

const PAGE_SIZE = 6;

export const TransactionList: React.FC<TransactionListProps> = ({
  search = '',
  filters,
  onView,
  onEdit,
}) => {
  const categories = useCategoryStore((s) => s.categories);
  const transactions = useCategoryStore((s) => s.transactions);
  const deleteTransaction = useCategoryStore((s) => s.deleteTransaction);

  const [currentPage, setCurrentPage] = useState(1);

  const rows = useMemo<TransactionRow[]>(() => {
    const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
    const query = search.trim().toLowerCase();

    return transactions
      .map((tx) => ({
        id: tx.id,
        title: tx.note || 'Expense entry',
        categoryId: tx.categoryId,
        categoryName: categoryMap.get(tx.categoryId) ?? 'Uncategorized',
        method: 'Card' as const,
        date: tx.date,
        amount: tx.amount,
      }))
      .filter((row) => {
        if (
          filters?.category &&
          filters.category !== 'all' &&
          row.categoryId !== filters.category
        ) {
          return false;
        }
        if (
          filters?.method &&
          filters.method !== 'all' &&
          row.method !== filters.method
        ) {
          return false;
        }
        if (query) {
          const text =
            `${row.title} ${row.categoryName} ${row.method} ${row.date} ${row.amount}`.toLowerCase();
          if (!text.includes(query)) return false;
        }
        return true;
      });
  }, [categories, transactions, search, filters]);

  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedRows = rows.slice(startIndex, startIndex + PAGE_SIZE);

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    message.success('Transaction deleted');
  };

  const columns: ColumnsType<TransactionRow> = [
    {
      title: 'Transaction',
      dataIndex: 'title',
      key: 'title',
      render: (title: string) => (
        <div className="text-sm font-medium text-font">{title}</div>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'categoryName',
      key: 'categoryName',
      render: (categoryName: string) => (
        <div className="text-sm text-font-secondary">{categoryName}</div>
      ),
    },
    {
      title: 'Method',
      dataIndex: 'method',
      key: 'method',
      render: (method: string) => (
        <div className="text-sm text-font-secondary">{method}</div>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => (
        <div className="text-sm text-font-secondary tabular-nums">{date}</div>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: number) => (
        <div className="text-sm font-semibold text-font tabular-nums">
          -{formatCurrency(amount)}
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <div className="flex items-center justify-end gap-1">
          <Tooltip title="View">
            <Button
              type="text"
              size="small"
              icon={<FiEye size={15} />}
              onClick={() => onView?.(record)}
              className="!text-font-secondary hover:!text-font"
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              type="text"
              size="small"
              icon={<FiEdit2 size={14} />}
              onClick={() => onEdit?.(record)}
              className="!text-font-secondary hover:!text-font"
            />
          </Tooltip>
          <Tooltip title="Delete">
            <Button
              type="text"
              size="small"
              danger
              icon={<FiTrash2 size={14} />}
              onClick={() => handleDelete(record.id)}
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-4 w-full max-w-6xl mx-auto">
      <div className="rounded-2xl border border-border bg-sidebar overflow-hidden shadow-2xs">
        <Table<TransactionRow>
          rowKey="id"
          columns={columns}
          dataSource={paginatedRows}
          pagination={false}
          scroll={{ x: 680 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <div className="text-sm text-font-secondary">
                    No transactions found
                  </div>
                }
              />
            ),
          }}
        />
      </div>

      {total > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <div className="text-xs text-font-secondary">
            Showing {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, total)} of{' '}
            {total}
          </div>

          <Pagination
            current={safePage}
            pageSize={PAGE_SIZE}
            total={total}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
            itemRender={(page, type, originalElement) => {
              if (type === 'prev') {
                return (
                  <Button
                    type="text"
                    size="small"
                    icon={<FiChevronLeft size={14} />}
                    className="!text-xs !font-medium !text-font-secondary hover:!text-font !flex !items-center !gap-1"
                  >
                    Previous
                  </Button>
                );
              }
              if (type === 'next') {
                return (
                  <Button
                    type="text"
                    size="small"
                    className="!text-xs !font-medium !text-font-secondary hover:!text-font !flex !items-center !gap-1"
                  >
                    Next
                    <FiChevronRight size={14} />
                  </Button>
                );
              }
              if (type === 'page') {
                return (
                  <div className="text-xs font-medium text-font">{page}</div>
                );
              }
              return originalElement;
            }}
          />
        </div>
      )}
    </div>
  );
};

export default TransactionList;
