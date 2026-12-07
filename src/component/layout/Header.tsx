// src/component/layout/Header.tsx
import React, { useMemo, useState } from 'react';
import { Avatar, Button, Dropdown, Input, Tooltip } from 'antd';
import { FiCheck, FiChevronDown, FiSearch } from 'react-icons/fi';
import { useUser } from '@clerk/react';
import { useLocation, useNavigate } from 'react-router-dom';
import ThemeSwitcher from '../../themeprovide/ThemeSwitcher';
import useProfileStore from '../../store(Zustand)/useProfileStore';
import { useCategoryStore } from '../../store(Zustand)/useCategoryStore';
import { formatCurrency } from '../Dashboard/utils/CurrencyTreading';
import Currency from '../profile/utils/Currency';
import { CURRENCY_OPTIONS, getInitials } from '../profile/utils/profileCalculations';

export const Header: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const categories = useCategoryStore((state) => state.categories);
  const transactions = useCategoryStore((state) => state.transactions);
  const setSearchQuery = useCategoryStore((state) => state.setSearchQuery);
  const openDrawer = useCategoryStore((state) => state.openDrawer);
  const convertAllAmounts = useCategoryStore((state) => state.convertAllAmounts);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { account, updateAccount } = useProfileStore();
  const { user } = useUser();

  const activeCurrency = Currency.normalizeCurrencyCode(account.currency);
  const currencySymbol = Currency.getCurrencySymbol(activeCurrency);

  const [currencyOpen, setCurrencyOpen] = useState(false);

  const handleCurrencySelect = (key: string) => {
    const nextCurrency = Currency.normalizeCurrencyCode(key);
    setCurrencyOpen(false);
    if (nextCurrency === activeCurrency) return;
    convertAllAmounts(activeCurrency, nextCurrency);
    updateAccount({ currency: nextCurrency });
  };

  const userFirst = account.firstName || user?.firstName || (account.fullName ? account.fullName.split(' ')[0] : user?.fullName ? user.fullName.split(' ')[0] : '');
  const userLast = account.lastName || user?.lastName || (account.fullName ? account.fullName.split(' ').slice(1).join(' ') : user?.fullName ? user.fullName.split(' ').slice(1).join(' ') : '');
  const displayUsername = (account.username || user?.username || '').trim();
  const initial = displayUsername
    ? getInitials(displayUsername)
    : getInitials(userFirst, userLast);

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
      keywords: string;
    }[] = [
      {
        label: 'Dashboard',
        subtitle: 'Overview, budget & charts',
        path: '/dashboard',
        keywords: 'dashboard overview budget savings charts analytics summary home',
      },
      {
        label: 'Categories',
        subtitle: 'Manage spending categories',
        path: '/categories',
        keywords: 'categories category budget spending limits',
      },
      {
        label: 'Transactions',
        subtitle: 'Expense history & records',
        path: '/transactions',
        keywords: 'transactions expenses history payments records',
      },
      {
        label: 'Profile · Account',
        subtitle: 'Personal info, currency & timezone',
        path: '/profile/account',
        keywords: 'profile account personal name email age dob currency timezone regional',
      },
      {
        label: 'Profile · Appearance',
        subtitle: 'Theme & accent color settings',
        path: '/profile/appearance',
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
  };

  const handleSelectPage = (path: string) => {
    setDropdownOpen(false);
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
    <header className="h-16 pl-3 pr-4 sm:pl-5 sm:pr-8 lg:px-8 border-b border-border bg-sidebar flex items-center justify-between gap-3 sticky top-0 z-40 shrink-0">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
        {/* Mobile & Tablet Logo */}
        <img
          src="/money-management.png"
          alt="Expense Tracker"
          onClick={() => navigate('/dashboard')}
          className="w-11 h-11 sm:w-12 sm:h-12 object-contain shrink-0 lg:hidden cursor-pointer"
        />

        {/* Search Bar */}
        <div className="relative flex-1 min-w-0 sm:flex-none sm:w-72 md:w-80 lg:w-96">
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
              handleSelectPage(matchedPages[0].path);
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
                        onMouseDown={() => handleSelectPage(page.path)}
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

      {/* Right Action Icons: Currency Switcher + Theme Switcher + Avatar */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3 shrink-0">
        <Dropdown
          trigger={['click']}
          placement="bottomRight"
          open={currencyOpen}
          onOpenChange={setCurrencyOpen}
          popupRender={() => (
            <div className="min-w-[112px] sm:min-w-[132px] lg:min-w-[148px] rounded-xl sm:rounded-2xl border border-border bg-modal-bg p-1 sm:p-1.5 shadow-xl flex flex-col gap-0.5 sm:gap-1">
              {CURRENCY_OPTIONS.map((opt) => {
                const isSelected = opt.value === activeCurrency;
                return (
                  <Button
                    key={opt.value}
                    type="text"
                    onClick={() => handleCurrencySelect(opt.value)}
                    className={`flex h-7 sm:h-8 lg:h-9 w-full items-center justify-between gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl px-2.5 sm:px-3 text-[11px] sm:text-xs lg:text-sm font-medium border-none shadow-none ${
                      isSelected
                        ? 'bg-primary text-on-brand font-semibold hover:bg-primary-hover hover:text-on-brand'
                        : 'bg-transparent text-font hover:bg-background-secondary hover:text-font'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <FiCheck className="shrink-0 text-xs sm:text-sm" />}
                  </Button>
                );
              })}
            </div>
          )}
        >
          <Button
            type="default"
            aria-label="Change currency"
            className="inline-flex h-8 w-8 sm:h-9 sm:w-auto lg:h-10 min-w-0 items-center justify-center gap-1 rounded-full border border-border bg-transparent px-0 sm:px-2.5 lg:px-3.5 text-xs sm:text-sm font-semibold text-font hover:bg-background-secondary shadow-none"
          >
            <span className="leading-none">{currencySymbol}</span>
            <span className="hidden sm:inline leading-none">{activeCurrency}</span>
            <FiChevronDown className="hidden lg:inline text-font-secondary text-xs" />
          </Button>
        </Dropdown>

        <ThemeSwitcher />

        {/* Profile Avatar */}
        <Tooltip title="View Profile">
          <Avatar
            size={36}
            src={account.avatarUrl || undefined}
            onClick={() => navigate('/profile')}
            className="theme-avatar h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 shrink-0 select-none cursor-pointer"
          >
            {initial}
          </Avatar>
        </Tooltip>
      </div>
    </header>
  );
};

export default Header;
