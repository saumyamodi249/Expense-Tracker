import React, { useMemo, useState } from 'react';
import type {
  FilterValues,
  TransactionNavbarProps,
} from '../../../types/transactiontypes';
import TransactionFilterBar from '../filter/TransactionFilterBar';
import TransactionButton from './TransactionButton';
import TransactionFilter from './TransactionFilter';
import TransactionRefresh from './TransactionRefresh';
import TransactionSearch from './TransactionSearch';

const INITIAL_FILTERS: FilterValues = {
  category: 'all',
  method: 'all',
};

export const TransactionNavbar: React.FC<TransactionNavbarProps> = ({
  onRefresh,
  onAddClick,
}) => {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterValues>(INITIAL_FILTERS);

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter((v) => v !== 'all').length,
    [filters]
  );

  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center gap-2.5 w-full">
        <TransactionSearch value={search} onChange={setSearch} />

        <div className="flex items-center gap-2">
          <TransactionFilter
            active={showFilters}
            activeCount={activeFilterCount}
            onClick={() => setShowFilters((prev) => !prev)}
          />
          <TransactionRefresh onRefresh={onRefresh} />
          <TransactionButton onClick={onAddClick} />
        </div>
      </div>

      {showFilters && (
        <div className="w-full max-w-250 mx-auto">
          <TransactionFilterBar
            values={filters}
            onChange={handleFilterChange}
            onClear={handleClearFilters}
          />
        </div>
      )}
    </div>
  );
};

export default TransactionNavbar;
