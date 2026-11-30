export type PaymentMethod = 'Card' | 'Wallet' | 'Bank Transfer' | 'Cash';

export interface FilterValues {
  category: string;
  method: string;
}

export interface TransactionFilterBarProps {
  values: FilterValues;
  onChange: (key: keyof FilterValues, value: string) => void;
  onClear: () => void;
}

export interface CategoryFilterSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export interface MethodFilterSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export interface ClearFiltersButtonProps {
  disabled: boolean;
  onClear: () => void;
}

export interface TransactionSearchProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export interface TransactionFilterProps {
  active?: boolean;
  activeCount?: number;
  onClick?: () => void;
}

export interface TransactionRefreshProps {
  onRefresh?: () => void;
}

export interface TransactionButtonProps {
  onClick?: () => void;
}

export interface TransactionNavbarProps {
  search?: string;
  onSearchChange?: (value: string) => void;
  showFilters?: boolean;
  activeFilterCount?: number;
  onToggleFilters?: () => void;
  onRefresh?: () => void;
  onAddClick?: () => void;
}

export interface TransactionRow {
  id: string;
  title: string;
  categoryId: string;
  categoryName: string;
  method: PaymentMethod;
  date: string;
  amount: number;
}

export interface TransactionListProps {
  search?: string;
  filters?: FilterValues;
  onView?: (item: TransactionRow) => void;
  onEdit?: (item: TransactionRow) => void;
}
