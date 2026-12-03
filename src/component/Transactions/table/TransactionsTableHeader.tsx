import type { ColumnsType } from 'antd/es/table';
import type {
  TableHeaderOptions,
  TransactionRow,
} from '../../../types/transactiontypes';
import AmountCell from './cells/AmountCell';
import CategoryCell from './cells/CategoryCell';
import DateCell from './cells/DateCell';
import MethodCell from './cells/MethodCell';
import RowActionsCell from './cells/RowActionsCell';
import TimeCell from './cells/TimeCell';
import TitleCell from './cells/TitleCell';

export function getTransactionTableColumns({
  onView,
  onEdit,
  onDelete,
}: TableHeaderOptions): ColumnsType<TransactionRow> {
  return [
    {
      title: 'Transaction',
      dataIndex: 'title',
      key: 'title',
      render: (title: string, record) => (
        <TitleCell title={title} notes={record.notes} />
      ),
    },
    {
      title: 'Category',
      dataIndex: 'categoryId',
      key: 'category',
      className: 'whitespace-nowrap',
      render: (categoryId: string) => <CategoryCell categoryId={categoryId} />,
    },
    {
      title: 'Method',
      dataIndex: 'method',
      key: 'method',
      responsive: ['md'],
      className: 'whitespace-nowrap',
      render: (method: TransactionRow['method']) => <MethodCell method={method} />,
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      responsive: ['sm'],
      className: 'whitespace-nowrap',
      render: (date: string) => <DateCell date={date} />,
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
      responsive: ['md'],
      className: 'whitespace-nowrap',
      render: (time?: string) => <TimeCell time={time} />,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      className: 'whitespace-nowrap',
      render: (amount: number) => <AmountCell amount={amount} />,
    },
    {
      title: 'Actions',
      key: 'actions',
      align: 'right',
      className: 'whitespace-nowrap',
      render: (_, record) => (
        <RowActionsCell
          record={record}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ),
    },
  ];
}
