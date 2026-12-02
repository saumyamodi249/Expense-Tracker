// src/component/layout/Header.tsx
import React, { useMemo, useState } from 'react';
import { Avatar, Badge, Button, Input, Space, Tooltip } from 'antd';
import { FiBell, FiMenu, FiSearch } from 'react-icons/fi';
import { useUser } from '@clerk/react';
import { useLocation, useNavigate } from 'react-router-dom';
import ThemeSwitcher from '../../themeprovide/ThemeSwitcher';
import useProfileStore from '../../store(Zustand)/useProfileStore';
import type { RouteOption } from '../../types/auth';
import { useCategoryStore } from '../../store(Zustand)/useCategoryStore';
import { formatCurrency } from '../Dashboard/utils/CurrencyTreading';
import { getInitials } from '../profile/utils/profileCalculations';

export interface HeaderProps {
  onSearch?: (query: string) => void;
  onNavigate?: (route: RouteOption) => void;
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  onNavigate,
  onOpenMobileMenu,
}) => {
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
  const showGlobalResults = dropdownOpen && trimmed.length > 0;

  const { matchedPages, matchedCategories, matchedTransactions } = useMemo(() => {
    if (!trimmed) {
      return { matchedPages: [], matchedCategories: [], matchedTransactions: [] };
    }

    const pages: {
      label: string;
      subtitle: string;
      path: string;
      routeOption: RouteOption;
      keywords: string;
    }[] = [
      {
        label: 'Dashboard',
        subtitle: 'Overview, budget & charts',
        path: '/dashboard',
        routeOption: 'dashboard',
        keywords: 'dashboard overview budget savings charts analytics summary home',
      },
      {
        label: 'Categories',
        subtitle: 'Manage spending categories',
        path: '/categories',
        routeOption: 'categories',
        keywords: 'categories category budget spending limits',
      },
      {
        label: 'Transactions',
        subtitle: 'Expense history & records',
        path: '/transactions',
        routeOption: 'transactions',
        keywords: 'transactions expenses history payments records',
      },
      {
        label: 'Profile · Account',
        subtitle: 'Personal info, currency & timezone',
        path: '/profile/account',
        routeOption: 'profile',
        keywords: 'profile account personal name email age dob currency timezone regional',
      },
      {
        label: 'Profile · Appearance',
        subtitle: 'Theme & accent color settings',
        path: '/profile/appearance',
        routeOption: 'profile',
        keywords: 'profile appearance theme dark light system accent color settings',
      },
    ];

    const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));

    return {
      matchedPages: pages.filter(
        (p) =>
          p.label.toLowerCase().includes(trimmed) ||
          p.subtitle.toLowerCase().includes(trimmed) ||
          p.keywords.includes(trimmed)
      ),
      matchedCategories: categories
        .filter((c) => c.name.toLowerCase().includes(trimmed))
        .slice(0, 4),
      matchedTransactions: transactions
        .filter((t) => {
          const noteMatch = (t.note || '').toLowerCase().includes(trimmed);
          const categoryMatch = (categoryNameById.get(t.categoryId) || '')
            .toLowerCase()
            .includes(trimmed);
          return noteMatch || categoryMatch;
        })
        .map((t) => ({
          ...t,
          categoryName: categoryNameById.get(t.categoryId) || '',
        })),
    };
  }, [categories, transactions, trimmed]);

  const handleSearchChange = (val: string) => {
    setSearchValue(val);
    setSearchQuery(val);
    setDropdownOpen(Boolean(val.trim()));
    onSearch?.(val);
  };

  const handleSelectPage = (path: string, routeOption: RouteOption) => {
    setDropdownOpen(false);
    onNavigate?.(routeOption);
    navigate(path);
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
    <header className="h-16 px-4 sm:px-6 md:px-8 border-b border-border bg-sidebar flex items-center justify-between gap-2 sm:gap-3 sticky top-0 z-40 shrink-0">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        {onOpenMobileMenu && (
          <Button
            type="text"
            aria-label="Open menu"
            icon={<FiMenu size={20} />}
            onClick={onOpenMobileMenu}
            className="lg:hidden w-9 h-9 p-0 flex items-center justify-center rounded-xl border border-border text-font hover:bg-background-tertiary shrink-0 cursor-pointer"
          />
        )}

        {/* Search Bar */}
        <div className="relative w-full max-w-44 sm:max-w-72 md:max-w-96">
        <Input
          prefix={<FiSearch className="text-font-secondary mr-1 text-sm" />}
          placeholder="Search dashboard, categories, transactions, profile..."
          value={searchValue}
          onChange={(e) => handleSearchChange(e.target.value)}
          onFocus={() => setDropdownOpen(Boolean(searchValue.trim()))}
          onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
          onPressEnter={() => {
            if (!trimmed) return;
            if (matchedPages.length > 0) {
              handleSelectPage(matchedPages[0].path, matchedPages[0].routeOption);
            } else if (matchedCategories.length > 0) {
              handleSelectCategory(matchedCategories[0].id);
            } else if (matchedTransactions.length > 0) {
              handleSelectTransaction();
            } else if (pathname !== '/categories') {
              setDropdownOpen(false);
              navigate('/categories');
            }
          }}
          allowClear
          className="chat-search-input rounded-full bg-background-secondary border-border hover:border-border focus:border-border text-font text-xs py-1.5 px-3 shadow-none"
        />

        {showGlobalResults && (
          <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border bg-modal-bg shadow-lg p-2 z-50 max-h-80 overflow-y-auto flex flex-col gap-1">
            {matchedPages.length === 0 &&
            matchedCategories.length === 0 &&
            matchedTransactions.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-font-tertiary">
                No matching pages, categories, or transactions
              </div>
            ) : (
              <>
                {matchedPages.length > 0 && (
                  <div>
                    <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-font-tertiary">
                      Pages
                    </div>
                    {matchedPages.map((page) => (
                      <div
                        key={page.path}
                        onMouseDown={() =>
                          handleSelectPage(page.path, page.routeOption)
                        }
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                      >
                        <div className="font-medium text-font truncate">
                          {page.label}
                        </div>
                        <div className="text-font-secondary truncate shrink-0">
                          {page.subtitle}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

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
                      Transactions ({matchedTransactions.length})
                    </div>
                    {matchedTransactions.map((tx) => (
                      <div
                        key={tx.id}
                        onMouseDown={handleSelectTransaction}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-background-secondary cursor-pointer text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-font truncate">
                            {tx.note || tx.categoryName || 'Transaction'}
                          </div>
                          {tx.categoryName && (
                            <div className="text-[11px] text-font-tertiary truncate">
                              {tx.categoryName}
                            </div>
                          )}
                        </div>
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
              navigate('/profile/account');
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
            src={account.avatarUrl || undefined}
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
