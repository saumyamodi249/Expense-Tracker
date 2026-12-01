import React from 'react';
import { Card, Empty } from 'antd';
import { FiTrendingDown } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCategoryStore } from '../../component/categories/store(Zustand)/useCategoryStore';
import { formatCurrency } from '../utils/CurrencyTreading';

export const RecentTransactionsCard: React.FC = () => {
  const navigate = useNavigate();
  const categories = useCategoryStore((s) => s.categories);
  const transactions = useCategoryStore((s) => s.transactions);

  const recentItems = transactions.slice(0, 5);
  const getCategoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name || 'Uncategorized';

  return (
    <Card className="rounded-2xl border border-border bg-modal-bg shadow-xs h-full">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xl font-semibold text-font">
              Recent Transactions
            </div>
            <div className="text-xs text-font-tertiary mt-0.5">
              Latest activity across all accounts
            </div>
          </div>

          <div
            onClick={() => navigate('/transactions')}
            className="text-xs font-medium text-font-secondary hover:text-font cursor-pointer transition-colors"
          >
            View all
          </div>
        </div>

        {recentItems.length === 0 ? (
          <div className="h-56 flex items-center justify-center">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No recent transactions yet."
            />
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-border">
            {recentItems.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-error/10 text-error flex items-center justify-center text-base shrink-0">
                    <FiTrendingDown />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-font truncate">
                      {tx.note || 'Expense entry'}
                    </div>
                    <div className="text-xs text-font-tertiary truncate">
                      {getCategoryName(tx.categoryId)} · {tx.method || 'Card'}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 tabular-nums">
                  <div className="text-sm font-semibold text-font">
                    -{formatCurrency(Number(tx.amount) || 0)}
                  </div>
                  <div className="text-xs text-font-tertiary">{tx.date}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
};

export default RecentTransactionsCard;
