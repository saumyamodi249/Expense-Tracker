import React from 'react';
import {
  FiCreditCard,
  FiDollarSign,
  FiRepeat,
  FiSmartphone,
} from 'react-icons/fi';
import type { MethodCellProps, PaymentMethod } from '../../../../types/transactiontypes';

const METHOD_ICON: Record<PaymentMethod, React.ReactNode> = {
  Card: <FiCreditCard size={13} />,
  Wallet: <FiSmartphone size={13} />,
  'Bank Transfer': <FiRepeat size={13} />,
  Cash: <FiDollarSign size={13} />,
};

export const MethodCell: React.FC<MethodCellProps> = ({ method }) => {
  return (
    <div className="inline-flex items-center gap-1.5 text-sm text-font-secondary">
      <div className="text-font-tertiary flex items-center">
        {METHOD_ICON[method] ?? <FiCreditCard size={13} />}
      </div>
      <div>{method}</div>
    </div>
  );
};

export default MethodCell;
