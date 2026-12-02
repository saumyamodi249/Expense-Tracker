// src/component/layout/Header.tsx
import React, { useMemo, useState } from 'react';
import { Avatar, Badge, Button, Input, Space, Tooltip } from 'antd';
import { FiBell, FiSearch } from 'react-icons/fi';
import { useUser } from '@clerk/react';
import { useLocation, useNavigate } from 'react-router-dom';
import ThemeSwitcher from '../../themeprovide/ThemeSwitcher';
import useProfileStore from '../../store/profileStore';
import type { RouteOption } from '../../types/auth';
import { useCategoryStore } from '../categories/store(Zustand)/useCategoryStore';
import { formatCurrency } from '../../Dashboard/utils/CurrencyTreading';
import { getInitials } from '../profile/common/Profile';

export interface HeaderProps {
  onSearch?: (query: string) => void;
  onNavigate?: (route: RouteOption) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onNavigate }) => {
  const [searchValue, setSearchValue] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const categories = useCategoryStore((state) => state.categories);
  const transactions = useCategoryStore((state) => state.transactions);
  const setSearchQuery = useCategoryStore((state) => state.setSearchQuery);
  const openDrawer = useCategoryStore((state) => state.openDrawer);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { account } = useProfileStore();
  const { user } = useUser();

  const userFirst = account.firstName || user?.firstName || (account.fullName ? account.fullName.split(' ')[0] : user?.fullName ? user.fullName.split(' ')[0] : '');
  const userLast = account.lastName || user?.lastName || (account.fullName ? account.fullName.split(' ').slice(1).join(' ') : user?.fullName ? user.fullName.split(' ').slice(1).join(' ') : '');
  const initial = getInitials(userFirst, userLast);

  const trimmed = searchValue.trim().toLowerCase();
  const showGlobalResults = pathname !== '/categories' && dropdownOpen && trimmed.length > 0;

  const { matchedCategories, matchedTransactions } = useMemo(() => {
    if (!trimmed) {
      return { matchedCategories: [], matchedTransactions: [] };
    }
    return {
      matchedCategories: categories
        .filter((c) => c.name.toLowerCase().includes(trimmed))
        .slice(0, 4),
      matchedTransactions: transactions
        .filter((t) => (t.note || '').toLowerCase().includes(trimmed))
        .slice(0, 4),
    };
  }, [categories, transactions, trimmed]);

  const handleSearchChange = (val: string) => {
    setSearchValue(val);
    setSearchQuery(val);
    setDropdownOpen(Boolean(val.trim()));
    onSearch?.(val);
  };

  const handleSelectCategory = (id: string) => {
    setDropdownOpen(false);
    openDrawer(id);
    navigate('/categories');
  };

  const handleSelectTransaction = () => {
    setDropdownOpen(false);
    navigate('/transactions');
  };

  return (
    <header className="h-16 px-6 sm:px-8 border-b border-border bg-sidebar flex items-center justify-between gap-4 sticky top-0 z-10 shrink-0">
      {/* Search Bar */}
      <div className="relative w-72 sm:w-80">
        <Input
          prefix={<FiSearch className="text-font-secondary mr-1 text-sm" />}
          placeholder="Search categories or transactions..."
          value={searchValue}
          onChange={(e) => handleSearchChange(e.target.value)}
          onFocus={() => setDropdownOpen(Boolean(searchValue.trim()))}
          onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
          onPressEnter={() => {
            if (pathname !== '/categories' && trimmed) {
              setDropdownOpen(false);
              navigate('/categories');
            }
          }}
          allowClear
          className="chat-search-input rounded-full bg-background-secondary border-border hover:border-border focus:border-border text-font text-xs py-1.5 px-3 shadow-none"
        />

        {showGlobalResults && (
          <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border bg-modal-bg shadow-lg p-2 z-50 max-h-80 overflow-y-auto flex flex-col gap-1">
            {matchedCategories.length === 0 && matchedTransactions.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-font-tertiary">
                No matching categories or transactions
              </div>
            ) : (
              <>
                {matchedCategories.length > 0 && (
                  <div>
                    <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
                      Categories
                    </div>
                    {matchedCategories.map((cat) => (
                      <div
                        key={cat.id}
                        onMouseDown={() => handleSelectCategory(cat.id)}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                      >
                        <div className="font-medium text-font truncate">{cat.name}</div>
                        <div className="text-font-secondary tabular-nums shrink-0">
                          {formatCurrency(cat.spent)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {matchedTransactions.length > 0 && (
                  <div>
                    <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
                      Transactions
                    </div>
                    {matchedTransactions.map((tx) => (
                      <div
                        key={tx.id}
                        onMouseDown={handleSelectTransaction}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                      >
                        <div className="font-medium text-font truncate">{tx.note}</div>
                        <div className="text-font-secondary tabular-nums shrink-0">
                          {formatCurrency(tx.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Right Action Icons: Theme Toggle + Notification Bell + Avatar */}
      <Space size={12} align="center">
        {/* Theme Switcher (Moon/Sun toggle) */}
        <ThemeSwitcher />

        {/* Notifications Bell */}
        <Tooltip title="Notifications">
          <Button
            type="text"
            shape="circle"
            aria-label="Notifications"
            onClick={() => {
              onNavigate?.('profile');
              navigate('/profile/notifications');
            }}
            className="w-9 h-9 p-0 flex items-center justify-center text-font-secondary hover:text-font hover:bg-background-tertiary transition-colors cursor-pointer relative border border-border"
          >
            <Badge dot className="notification-badge" offset={[-2, 2]}>
              <FiBell size={18} className="text-font-secondary hover:text-font" />
            </Badge>
          </Button>
        </Tooltip>

        {/* Profile Avatar */}
        <Tooltip title="View Profile">
          <Avatar
            size={36}
            onClick={() => {
              onNavigate?.('profile');
              navigate('/profile/account');
            }}
            className="theme-avatar shrink-0 select-none cursor-pointer"
          >
            {initial}
          </Avatar>
        </Tooltip>
      </Space>
    </header>
  );
};

export default Header;
