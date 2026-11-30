import type { TransactionRow as TransactionRowType } from '../../../types/transactiontypes';

export function getTransactionRowProps(
  onRowClick?: (record: TransactionRowType) => void
) {
  return (record: TransactionRowType) => ({
    className: 'transition-colors cursor-default',
    onDoubleClick: () => onRowClick?.(record),
  });
}
