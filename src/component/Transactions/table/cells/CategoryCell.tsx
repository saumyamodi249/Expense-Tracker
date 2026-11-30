import React from 'react';
import type { CategoryCellProps } from '../../../../types/transactiontypes';
import { useCategoryStore } from '../../../categories/store(Zustand)/useCategoryStore';

export const CategoryCell: React.FC<CategoryCellProps> = ({ categoryId }) => {
  const categories = useCategoryStore((s) => s.categories);
  const category = categories.find((c) => c.id === categoryId);
  const name = category?.name ?? 'Uncategorized';
  const color = category?.color ?? 'charcoal';

  return (
    <div className="inline-flex items-center gap-2 text-sm font-medium text-font">
      <div className={`w-2 h-2 rounded-full shrink-0 cat-dot-${color}`} />
      <div className="truncate max-w-[130px]">{name}</div>
    </div>
  );
};

export default CategoryCell;
