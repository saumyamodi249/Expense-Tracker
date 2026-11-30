import React from 'react';
import { Button, Tooltip } from 'antd';
import { FiEdit2, FiEye, FiTrash2 } from 'react-icons/fi';
import type { RowActionsCellProps } from '../../../../types/transactiontypes';

export const RowActionsCell: React.FC<RowActionsCellProps> = ({
  record,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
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
          onClick={() => onDelete(record)}
        />
      </Tooltip>
    </div>
  );
};

export default RowActionsCell;
