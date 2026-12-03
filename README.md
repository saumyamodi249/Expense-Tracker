# Expense Tracker — Complete Project Flow & File Connection Guide

A React 19 + TypeScript + Vite personal finance and expense tracking web application featuring Clerk authentication, per-user local persistence via Zustand, multi-currency live conversion, interactive Recharts visualizations, Ant Design 6 UI components, and dynamic Light/Dark/System + Accent theming.

---

## Table of Contents

1. [Tech Stack](#1-tech-stack)
2. [Getting Started](#2-getting-started)
3. [High-Level Project Flow](#3-high-level-project-flow)
4. [Quick Finder: Which Feature Lives in Which File?](#4-quick-finder-which-feature-lives-in-which-file)
5. [User Flow -> Code Execution Trace](#5-user-flow---code-execution-trace)
6. [State Management & Data Flow (Zustand + LocalStorage)](#6-state-management--data-flow-zustand--localstorage)
7. [Theme & Styling Architecture](#7-theme--styling-architecture)
8. [Complete File-by-File Connection Map](#8-complete-file-by-file-connection-map)
   - [Entry, Routing & Auth](#81-entry-routing--auth)
   - [Layout Shell & Navigation](#82-layout-shell--navigation)
   - [Providers & Theme System](#83-providers--theme-system)
   - [Zustand Stores](#84-zustand-stores)
   - [TypeScript Types](#85-typescript-types)
   - [Dashboard Module](#86-dashboard-module)
   - [Categories Module](#87-categories-module)
   - [Transactions Module](#88-transactions-module)
   - [Profile & Settings Module](#89-profile--settings-module)

---

## 1. Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | React 19 + TypeScript + Vite | SPA rendering, type safety, fast bundling |
| **Routing** | `react-router-dom` v7 | Client-side navigation (`/dashboard`, `/categories`, `/transactions`, `/profile/:tab`, `/signin`, `/signup`) |
| **Authentication** | `@clerk/react` | Sign-in, Sign-up, session management, multi-session sign-out |
| **State & Persistence** | `zustand` + `persist` middleware | Global state synced to user-scoped `localStorage` keys |
| **UI Library** | `antd` v6 + `@ant-design/cssinjs` | Tables, Modals, Drawers, Forms, Inputs, Selectors, DatePickers |
| **Styling** | Tailwind CSS v4 + CSS custom properties | Responsive layout + Light/Dark/System & 10+ Accent themes (`src/index.css`) |
| **Charts** | `recharts` | Cash flow charts, Category donut chart, Weekly overview, Profile completeness ring |
| **Animations & Icons** | `motion` + `react-icons` | Animated theme switcher icon + consistent vector icons |

---

## 2. Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env` and set your Clerk Publishable Key:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
   ```
3. **Run development server:**
   ```bash
   npm run dev
   ```
4. **Build or lint:**
   ```bash
   npm run build   # tsc -b && vite build
   npm run lint    # eslint .
   ```

---

## 3. High-Level Project Flow

The application boots from `index.html` -> `src/main.tsx` -> `src/App.tsx` -> `src/pages/Home.tsx`. Once Clerk confirms an active session, `src/component/Main.tsx` syncs the user's isolated `localStorage` stores, fetches live currency rates, and mounts the persistent layout shell (`MainLayout`) around the router (`Path`).

```mermaid
flowchart TD
    HTML["index.html"] --> MAIN["src/main.tsx<br/>(AntdConfigProvider + ClerkProvider)"]
    MAIN --> APP["src/App.tsx<br/>(BrowserRouter)"]
    APP --> HOME["src/pages/Home.tsx<br/>(Clerk useAuth Gate)"]

    HOME -- "Not Signed In" --> SIGNIN["src/auth/SignIn.tsx"]
    HOME -- "Signed In" --> SHELL["src/component/Main.tsx"]

    SHELL --> SYNC1["Currency.fetchLiveRatesInInr()"]
    SHELL --> SYNC2["syncCategoryUser(user.id)"]
    SHELL --> SYNC3["syncProfileUser(clerkUser)"]
    SHELL --> LAYOUT["src/component/layout/MainLayout.tsx"]

    LAYOUT --> SIDEBAR["Sidebar.tsx (Desktop)"]
    LAYOUT --> HEADER["Header.tsx (Global Search + ThemeSwitcher + Avatar)"]
    LAYOUT --> BOTTOM["Bottom.tsx (Mobile Nav)"]
    LAYOUT --> PATH["src/route/Path.tsx (React Router)"]

    PATH -- "/categories or /" --> CAT["CategoriesPage.tsx"]
    PATH -- "/dashboard" --> DASH["DashboardPage.tsx"]
    PATH -- "/transactions" --> TX["TransactionsPage.tsx"]
    PATH -- "/profile/:tab" --> PROF["ProfilePage.tsx"]
    PATH -- "/signin" --> SIGNIN
    PATH -- "/signup" --> SIGNUP["src/auth/SignUp.tsx"]
```

---

## 4. Quick Finder: Which Feature Lives in Which File?

Use this table whenever you want to locate **where a UI element or user action is implemented** and **which files it connects to**:

| What the User Sees / Does | Primary UI File | Connected Logic / Store / Target File |
| :--- | :--- | :--- |
| **Login / Sign Up screen** | `src/auth/SignIn.tsx`, `src/auth/SignUp.tsx` | Guarded by `src/pages/Home.tsx` (`useAuth`) |
| **Log Out button & confirmation popup** | `src/auth/Logout.tsx`, `src/auth/LogoutModal.tsx` | Rendered in `Sidebar.tsx` & `ProfileDescription.tsx`; calls Clerk `signOut({ sessionId })` |
| **Left Sidebar (Desktop) & Bottom Bar (Mobile)** | `src/component/layout/Sidebar.tsx`, `src/component/layout/Bottom.tsx` | Navigates to routes defined in `src/route/Path.tsx` |
| **Top Bar Global Search** | `src/component/layout/Header.tsx` | Reads `useCategoryStore` (`categories`, `transactions`), calls `setSearchQuery` / `openDrawer`, navigates via React Router |
| **Top Bar Sun/Moon/System Theme Button** | `src/themeprovide/ThemeSwitcher.tsx` | Calls `src/themeprovide/theme.ts` (`setThemePreference`), observed by `src/providers/AntdConfigProvider.tsx` |
| **Top Bar User Avatar** | `src/component/layout/Header.tsx` | Reads `useProfileStore` (`account.avatarUrl`) + Clerk `useUser()`; clicking navigates to `/profile/account` |
| **Categories Page (Default & Custom Grids)** | `src/component/categories/page/CategoriesPage.tsx` | Uses `useCategoryFilterSearch.ts` -> `useCategoryStore.ts` |
| **"+ Add Category" Modal** | `src/component/categories/categorybutton/AddCategoryModal.tsx` | Uses `IconPickerGrid.tsx`, `ColorSwatchPicker.tsx`, `categoryValidators.ts` -> `useCategoryStore.addCategory()` |
| **Category Slide-Over Drawer (Quick Expense, Edit Limit, Delete)** | `src/component/categories/slider/CategorySlider.tsx` | Uses `useCategorySlider.ts` -> `CategoriesSliderCard.tsx`, `AmoutNote.tsx`, `EditBudgetLimit.tsx`, `CategoryTransactionList.tsx` |
| **Dashboard Hero Balance Card & Quick Add / CSV Export** | `src/component/Dashboard/banner/BalanceCard.tsx` | Uses `BudgetExpensesSaving.ts`, `useDashboardStore.ts`, `useDashboardExport.ts`, `TransactionFormModal.tsx` |
| **Dashboard 3 KPI Summary Cards** | `src/component/Dashboard/banner/BudgetExpensesSaving.tsx` | Reads `useCategoryStore` -> `BudgetExpensesSaving.ts` & `CurrencyTreading.ts` |
| **Dashboard Charts (Income vs Expense, Donut, Weekly, Recent)** | `src/component/Dashboard/charts/DashboardCharts.tsx` | Connects `IncomeVSExpenseCard`, `ExpenseByCategoryCard`, `MonthlyOverviewCard`, `RecentTransactionsCard` |
| **Transactions Table, Search, Filters & Pagination** | `src/component/Transactions/page/TransactionsPage.tsx` | Connects `TransactionNavbar`, `TransactionsTable`, `TransactionsPagination`, `useTransactionStore`, `useCategoryStore` |
| **Add / Edit / Receipt / Delete Transaction Modals** | `src/component/Transactions/modals/*` | Writes directly to `useCategoryStore` (`logTransaction`, `updateTransaction`, `deleteTransaction`) |
| **Profile Banner (Avatar Upload, Remove, Verified Badge, Tabs)** | `src/component/profile/banner/BannerCard.tsx` | Connects `AvatarPicture`, `DeleteProfile`, `Identification`, `Verification`, `ProfileTabs` -> `useProfileStore` |
| **Profile Account Settings & Live Currency Conversion** | `src/component/profile/Account/Account.tsx` | Updates `useProfileStore` and calls `useCategoryStore.convertAllAmounts()` via `Currency.ts` |
| **Profile Appearance (Theme, Accent Color, Live Preview)** | `src/component/profile/Appearance/Appearance.tsx` | Updates `useProfileStore`, calls `theme.ts` (`setThemePreference`, `applyAccentColor`), previews via `DashboardPreview.tsx` |

---

## 5. User Flow -> Code Execution Trace

### Flow A: App Startup & Multi-User Isolation
1. `index.html` loads `/src/main.tsx`.
2. `src/main.tsx` wraps `<App />` inside `<AntdConfigProvider>` (for Ant Design theme tokens) and `<ClerkProvider>` (using `VITE_CLERK_PUBLISHABLE_KEY`).
3. `src/App.tsx` wraps `<Home />` inside `<BrowserRouter>`.
4. `src/pages/Home.tsx` checks `useAuth()`:
   - While Clerk loads (`!isLoaded`), renders `null`.
   - If signed out, renders `<SignInPage />` (`src/auth/SignIn.tsx`).
   - If signed in, renders `<Main />` (`src/component/Main.tsx`).
5. `src/component/Main.tsx` runs two startup effects:
   - Fetches live INR exchange rates (`Currency.fetchLiveRatesInInr()`).
   - Calls `syncCategoryUser(user.id)` and `syncProfileUser(...)` so each Clerk user has their own `localStorage` namespace (`expense_tracker_categories_store_<userId>` and    `expense-tracker-profile-settings-<userId>`).
6. `Main.tsx` renders `<MainLayout><Path /></MainLayout>`, defaulting `/` to `/categories`.

### Flow B: Adding / Editing / Deleting an Expense (Cross-Module Sync)
Because **`useCategoryStore` (`src/store(Zustand)/useCategoryStore.ts`) is the single source of truth** for both `categories` and `transactions`, creating or editing an expense anywhere updates the entire app immediately:
- **From Categories Drawer:** `CategoryCard` -> `openDrawer(id)` -> `CategorySlider` -> `AmoutNote` -> `useCategoryStore.logTransaction()`.
- **From Dashboard Hero:** `BalanceCard` -> `BalanceExport` ("Add Transaction") -> `useDashboardStore.openTransactionModal()` -> `TransactionFormModal` -> `useCategoryStore.logTransaction()`.
- **From Transactions Page:** `TransactionNavbar` -> `TransactionButton` -> `useTransactionStore.openAddModal()` -> `TransactionFormModal` -> `useCategoryStore.logTransaction()` (or `updateTransaction()`).
- **Side Effect:** Every `logTransaction`, `updateTransaction`, or `deleteTransaction` automatically recalculates the parent category's `spent` total, which immediately updates:
  - Category progress bars (`CategoryCard.tsx`)
  - Dashboard totals & savings (`BalanceCard.tsx`, `BudgetExpensesSaving.tsx`)
  - Dashboard charts & recent list (`DashboardCharts.tsx`)
  - Transactions table (`TransactionsTable.tsx`)

### Flow C: Switching Currency (`USD` / `INR` / `EUR` / `GBP`)
1. User selects a new currency in `ProfilePage` -> `Account` -> `RegionalPreferences` -> `CurrencyTimezoneSelect.tsx`.
2. `ProfilePage.tsx` (`handleAccountChange`) detects the currency change:
   - Calls `useCategoryStore.convertAllAmounts(prevCurrency, nextCurrency)`.
   - `convertAllAmounts` uses `Currency.convertCurrency()` (`src/component/profile/utils/Currency.ts`), converting via INR as the base currency using live cached rates (or fallback rates) in `localStorage`.
   - Updates `useProfileStore.updateAccount({ currency: nextCurrency })`.
3. All formatters (`CurrencyTreading.ts`, `categoryCalculations.ts`, `profileCalculations.ts`) automatically display the new currency symbol and converted values.

### Flow D: Changing Theme & Accent Color
1. **Top Header Quick Toggle:** Clicking `ThemeSwitcher.tsx` cycles `light -> dark -> system` via `setThemePreference()` in `src/themeprovide/theme.ts`, updating `document.documentElement.dataset.theme` and `data-color-scheme`, and persisting to `localStorage['hexacoder-theme']`.
2. **Profile Appearance Tab:** `ProfilePage.tsx` -> `Appearance.tsx` updates `useProfileStore.updateAppearance()`, calling `setThemePreference()` (for Light/Dark/System) or `applyAccentColor()` (for preset IDs or custom hex colors in `localStorage['hexacoder-accent']`).
3. **Sync with Ant Design:** `AntdConfigProvider.tsx` watches `data-color-scheme` via `MutationObserver` + `useSyncExternalStore` and reads `useProfileStore((s) => s.appearance.accent)`, feeding dynamic tokens from `getAntdThemeConfig(isDark)` into Ant Design's `<ConfigProvider>`.

---

## 6. State Management & Data Flow (Zustand + LocalStorage)

| Store File | Purpose | Persisted? | `localStorage` Key | Primary Consumers |
| :--- | :--- | :--- | :--- | :--- |
| `src/store(Zustand)/useCategoryStore.ts` | Holds `categories`, `transactions`, `searchQuery`, `activeCategoryId`, `isAddModalOpen`, `isDrawerOpen` + CRUD & currency conversion | Yes (partialized to `categories` & `transactions`) | `expense_tracker_categories_store_<userId>` | `Main.tsx`, `Header.tsx`, `CategoriesPage`, `DashboardPage`, `TransactionsPage`, `ProfilePage`, `DashboardPreview.ts` |
| `src/store(Zustand)/useProfileStore.ts` | Holds `account` (name, email, age, DOB, currency, timezone, avatarUrl), `appearance` (theme, accent), `removeModalOpen` + migrations | Yes (version 2, partialized to `account` & `appearance`) | `expense-tracker-profile-settings-<userId>` | `Main.tsx`, `AntdConfigProvider.tsx`, `Header.tsx`, `ProfilePage`, `Profile hooks`, `CurrencyTreading.ts`, `categoryCalculations.ts` |
| `src/store(Zustand)/useTransactionStore.ts` | UI state for Transactions page: `search`, `filters`, `formOpen`, `editingTx`, `receiptTx`, `deletingTx` | No (in-memory) | — | `TransactionsPage.tsx` |
| `src/store(Zustand)/useDashboardStore.ts` | UI state for Dashboard page: `incomeExpenseView` (`bar` / `line`) and `isTransactionModalOpen` | No (in-memory) | — | `BalanceCard.tsx`, `IncomeVSExpenseCard.tsx` |

**Additional LocalStorage Keys (Non-Zustand):**
- `expense-tracker-inr-rates` — Managed by `src/component/profile/utils/Currency.ts` (6-hour TTL cache of INR exchange rates from `open.er-api.com` / `api.frankfurter.dev`).
- `hexacoder-theme` — Managed by `src/themeprovide/theme.ts` (`light`, `dark`, or `system`).
- `hexacoder-accent` — Managed by `src/themeprovide/theme.ts` (preset ID like `charcoal`, `blue`, or custom `#rrggbb`).

---

## 7. Theme & Styling Architecture

```mermaid
flowchart LR
    CSS["src/index.css<br/>(:root light-dark() variables + @theme inline + [data-accent])"] --> TAILWIND["Tailwind Utility Classes<br/>(bg-background, text-font, bg-primary, border-border)"]
    THEME["src/themeprovide/theme.ts<br/>(applyThemePreference, applyAccentColor, getAntdThemeConfig)"] --> DOM["document.documentElement<br/>(data-color-scheme, data-theme, data-accent)"]
    DOM --> CSS
    DOM --> ANTD["src/providers/AntdConfigProvider.tsx<br/>(MutationObserver + ConfigProvider)"]
    PROFSTORE["useProfileStore.appearance"] --> ANTD
    SWITCHER["src/themeprovide/ThemeSwitcher.tsx"] --> THEME
    APPEARANCE["src/component/profile/Appearance/*"] --> THEME
    APPEARANCE --> PROFSTORE
```

- **CSS Layer Order (`src/index.css`):** `@layer theme, base, antd, components, utilities;` with `@custom-variant dark` bound to `[data-color-scheme="dark"]`.
- **10 Built-in Accents + Custom Hex:** `charcoal`, `blue`, `indigo`, `purple`, `rose`, `crimson`, `orange`, `amber`, `teal`, `green`, or any `#rrggbb` hex value set dynamically via `--theme-color-primary`.

---

## 8. Complete File-by-File Connection Map

### 8.1 Entry, Routing & Auth

| File | Role | Connects To (Imports) | Connected From (Used By) |
| :--- | :--- | :--- | :--- |
| `index.html` | HTML root shell & favicon (`/money-management.png`) | `/src/main.tsx` | Browser entry point |
| `src/main.tsx` | Mounts React app with Ant Design & Clerk providers | `App.tsx`, `AntdConfigProvider.tsx`, `@clerk/react`, `index.css` | `index.html` |
| `src/App.tsx` | Configures `BrowserRouter` | `pages/Home.tsx`, `react-router-dom` | `src/main.tsx` |
| `src/pages/Home.tsx` | Auth gate: renders `SignInPage` or `Main` based on Clerk session | `Main.tsx`, `SignIn.tsx`, `@clerk/react` | `src/App.tsx` |
| `src/component/Main.tsx` | Authenticated app root: fetches FX rates, syncs user stores, renders layout & routes | `Path.tsx`, `MainLayout.tsx`, `useProfileStore.ts`, `useCategoryStore.ts`, `Currency.ts` | `src/pages/Home.tsx` |
| `src/route/Path.tsx` | Central route table (`/`, `/categories`, `/dashboard`, `/transactions`, `/profile/:tab`, `/signin`, `/signup`) | All 4 Page components + `SignIn.tsx`, `SignUp.tsx` | `src/component/Main.tsx` |
| `src/auth/SignIn.tsx` | Clerk `<SignIn />` centered page | `@clerk/react` | `Home.tsx`, `Path.tsx` |
| `src/auth/SignUp.tsx` | Clerk `<SignUp />` centered page | `@clerk/react` | `Path.tsx` |
| `src/auth/Logout.tsx` | Log Out button that opens `LogoutModal` | `LogoutModal.tsx`, `types/auth.ts` | `Sidebar.tsx`, `ProfileDescription.tsx` |
| `src/auth/LogoutModal.tsx` | Confirmation modal calling Clerk `signOut({ sessionId })` | `@clerk/react`, `antd` | `Logout.tsx` |

### 8.2 Layout Shell & Navigation

| File | Role | Connects To (Imports) | Connected From (Used By) |
| :--- | :--- | :--- | :--- |
| `src/component/layout/MainLayout.tsx` | Persistent viewport wrapper (Sidebar + Header + `<main>` + Bottom) | `Sidebar.tsx`, `Header.tsx`, `Bottom.tsx` | `src/component/Main.tsx` |
| `src/component/layout/Sidebar.tsx` | Desktop left navigation (`Dashboard`, `Transactions`, `Categories`, `Profile`) + `Logout` | `Logout.tsx`, `react-router-dom` | `MainLayout.tsx` |
| `src/component/layout/Header.tsx` | Sticky top bar with global search dropdown (pages, categories, transactions), `ThemeSwitcher`, and Profile `Avatar` | `ThemeSwitcher.tsx`, `useProfileStore.ts`, `useCategoryStore.ts`, `CurrencyTreading.ts`, `profileCalculations.ts` | `MainLayout.tsx` |
| `src/component/layout/Bottom.tsx` | Mobile/tablet 4-tab bottom navigation bar | `react-router-dom` | `MainLayout.tsx` |

### 8.3 Providers & Theme System

| File | Role | Connects To (Imports) | Connected From (Used By) |
| :--- | :--- | :--- | :--- |
| `src/providers/AntdConfigProvider.tsx` | Bridges DOM color scheme + Zustand accent color to Ant Design `<ConfigProvider>` & `<AntdApp>` | `theme.ts`, `useProfileStore.ts`, `antd`, `@ant-design/cssinjs` | `src/main.tsx` |
| `src/themeprovide/theme.ts` | Theme/accent constants, `localStorage` helpers, `applyThemePreference`, `applyAccentColor`, `getAntdThemeConfig` | — | `AntdConfigProvider.tsx`, `ThemeSwitcher.tsx`, `ProfilePage.tsx`, `AccentColorPalette.tsx` |
| `src/themeprovide/ThemeSwitcher.tsx` | Animated Light/Dark/System SVG button using `motion/react` & `useSyncExternalStore` | `theme.ts`, `motion/react` | `Header.tsx` |
| `src/index.css` | Tailwind v4 `@theme inline`, `light-dark()` CSS tokens, accent selectors, AntD overrides | Tailwind CSS v4 | `src/main.tsx` |

### 8.4 Zustand Stores

| File | Role | Connects To (Imports) | Connected From (Used By) |
| :--- | :--- | :--- | :--- |
| `src/store(Zustand)/useCategoryStore.ts` | Category & Transaction CRUD, modal/drawer state, `syncCategoryUser`, `convertAllAmounts` | `types/categorytypes.ts`, `Currency.ts` | `Main.tsx`, `Header.tsx`, `CategoriesPage`, `Category hooks`, `AddCategoryModal`, `BalanceCard`, `BudgetExpensesSaving`, `DashboardCharts`, `RecentTransactionsCard`, `useDashboardExport`, `TransactionsPage`, `TransactionsTable`, `TransactionFormModal`, `CategoryFilterSelect`, `CategoryDateRow`, `CategoryCell`, `ProfilePage`, `DashboardPreview.ts` |
| `src/store(Zustand)/useProfileStore.ts` | Account & Appearance settings, `syncProfileUser`, v2 schema migration | `types/profiletypes.ts`, `profileCalculations.ts` | `Main.tsx`, `AntdConfigProvider.tsx`, `Header.tsx`, `ProfilePage`, `Profile hooks`, `CurrencyTreading.ts`, `categoryCalculations.ts` |
| `src/store(Zustand)/useTransactionStore.ts` | Transaction page search, filters, and modal states | `types/transactiontypes.ts` | `TransactionsPage.tsx` |
| `src/store(Zustand)/useDashboardStore.ts` | Dashboard chart view toggle (`bar`/`line`) & quick-add modal flag | `types/dashboardtypes.ts` | `BalanceCard.tsx`, `IncomeVSExpenseCard.tsx` |

### 8.5 TypeScript Types

| File | Role | Connects To | Connected From |
| :--- | :--- | :--- | :--- |
| `src/types/auth.ts` | `LogoutProps` | — | `Logout.tsx` |
| `src/types/categorytypes.ts` | `Category`, `TransactionItem`, `CreateCategoryDTO`, `LogTransactionDTO` | `transactiontypes.ts` | `useCategoryStore.ts`, Categories & Dashboard modules |
| `src/types/dashboardtypes.ts` | `Expense`, `DashboardTotals`, `StateCardItem`, chart point & card props | — | `useDashboardStore.ts`, Dashboard components & utils |
| `src/types/profiletypes.ts` | `ProfileTabKey`, `SupportedCurrency`, `CurrencyRatesMap`, `AccountSettings`, `AppearanceSettings`, form/card props | — | `useProfileStore.ts`, Profile components & utils |
| `src/types/transactiontypes.ts` | `PaymentMethod`, `FilterValues`, `TransactionRow`, table/filter/pagination/modal props | — | `useTransactionStore.ts`, `categorytypes.ts`, Transactions module |

### 8.6 Dashboard Module

All files live under `src/component/Dashboard/`:

| Subfolder / File | Role | Connects To |
| :--- | :--- | :--- |
| `page/DashboardPage.tsx` | Main Dashboard layout | `DashboardHeader`, `BalanceCard`, `BudgetExpensesSaving`, `DashboardCharts` |
| `header/DashboardHeader.tsx` | Page title & description header | `DashboardNav.tsx` |
| `header/DashboardNav.tsx` | Breadcrumb/nav indicator for Dashboard | — |
| `banner/BalanceCard.tsx` | Hero balance banner + quick-add `TransactionFormModal` | `useCategoryStore`, `useDashboardStore`, `useDashboardExport`, `BudgetExpensesSaving.ts`, `BalanceInfo`, `BalanceExport`, `TransactionFormModal` |
| `banner/BalanceInfo.tsx` | Greeting (from Clerk/Profile) & net savings display | `useProfileStore`, `@clerk/react`, `CurrencyTreading.ts` |
| `banner/BalanceExport.tsx` | "Add Expense" & "Export CSV" buttons | `types/dashboardtypes.ts` |
| `banner/BudgetExpensesSaving.tsx` | 3 KPI stat cards (Total Budget, Total Expenses, Net Savings) | `useCategoryStore`, `useProfileStore`, `CurrencyTreading.ts` |
| `charts/DashboardCharts.tsx` | Computes memoized chart datasets & renders 4 dashboard cards | `useCategoryStore`, `BudgetExpensesSaving.ts`, `ExpenseByCategory.ts`, `IncomeVSExpense.ts`, `MonthlyOverview.ts`, the 4 chart/list cards |
| `charts/IncomeVSExpenseCard.tsx` | Card wrapper with Bar/Line view toggle | `useDashboardStore`, `IncomeVSExpenseChart.tsx` |
| `charts/IncomeVSExpenseChart.tsx` | Recharts Bar/Line chart for monthly budget vs expense | `CurrencyTreading.ts` |
| `charts/ExpenseByCategoryCard.tsx` | Card wrapper for category spending breakdown | `CategoryDonutChart.tsx`, `types/dashboardtypes.ts` |
| `charts/CategoryDonutChart.tsx` | Recharts Donut chart with custom tooltip | `recharts`, `CurrencyTreading.ts` |
| `charts/MonthlyOverviewCard.tsx` | Card wrapper for weekly spending overview | `MonthlyOverviewChart.tsx`, `types/dashboardtypes.ts` |
| `charts/MonthlyOverviewChart.tsx` | Weekly spending chart | `CurrencyTreading.ts` |
| `charts/RecentTransactionsCard.tsx` | Latest transactions list with link to `/transactions` | `useCategoryStore`, `CurrencyTreading.ts`, `react-router-dom` |
| `hooks/useDashboardExport.ts` | Converts store transactions/categories into downloadable `dashboard-expenses.csv` | `useCategoryStore`, `types/categorytypes.ts`, `types/dashboardtypes.ts` |
| `utils/BudgetExpensesSaving.ts` | `calculateCategoryDashboardTotals`, `buildStateCards` | `types/categorytypes.ts`, `types/dashboardtypes.ts` |
| `utils/CurrencyTreading.ts` | `formatCurrency` (using active profile currency), `formatTrendPercent` | `useProfileStore`, `Currency.ts` |
| `utils/ExpenseByCategory.ts` | `buildExpenseByCategory` | `categoryConstants.tsx`, `types/categorytypes.ts`, `types/dashboardtypes.ts` |
| `utils/IncomeVSExpense.ts` | `buildMonthlyCashFlow` | `types/categorytypes.ts`, `types/dashboardtypes.ts` |
| `utils/MonthlyOverview.ts` | `buildWeeklySpending` | `types/categorytypes.ts`, `types/dashboardtypes.ts` |

### 8.7 Categories Module

All files live under `src/component/categories/`:

| Subfolder / File | Role | Connects To |
| :--- | :--- | :--- |
| `page/CategoriesPage.tsx` | Main Categories view (Default + Custom sections, Add modal, Slide-over drawer) | `useCategoryFilterSearch`, `useCategoryStore`, `Categorydescription`, `CategorySection`, `CategoryCard`, `AddCategoryModal`, `CategorySlider` |
| `header/Categorydescription.tsx` | Page title, "+ Add Category" trigger | `CategoryNav.tsx` |
| `header/CategoryNav.tsx` | Categories breadcrumb/navigation | `react-router-dom` |
| `card/CategorySection.tsx` | Responsive grid wrapper with section heading & count | — |
| `card/CategoryCard.tsx` | Individual category card (icon, name, spent/budget, overspent warning, progress bar) | `CategoryCardHeader`, `CategoryCardOver`, `CategoryProgressBar`, `useCategoryCalculationAndValidator.ts` |
| `card/CategoryCardHeader.tsx` | Category icon badge & title | `categoryConstants.tsx` |
| `card/CategoryCardOver.tsx` | Displays remaining vs overspent status | `useCategoryCalculationAndValidator.ts`, `types/categorytypes.ts` |
| `card/CategoryProgressBar.tsx` | Ant Design `<Progress>` styled with category color & over-budget state | `antd` |
| `categorybutton/AddCategoryModal.tsx` | Modal with Default/Custom tabs, Name, Monthly Limit, Initial Spent, Icon & Color pickers | `useCategoryStore`, `IconPickerGrid`, `ColorSwatchPicker`, `categoryConstants.tsx`, `categoryValidators.ts` |
| `categorybutton/IconPickerGrid.tsx` | Selectable icon grid | `categoryConstants.tsx` |
| `categorybutton/ColorSwatchPicker.tsx` | 10-color swatch selector | `antd` |
| `slider/CategorySlider.tsx` | Right-side AntD `<Drawer>` for category details, quick expense logging, budget editing, transaction list, and deletion | `useCategorySlider`, `categoryConstants.tsx`, `CategoriesSliderCard`, `AmoutNote`, `EditBudgetLimit`, `CategoryTransactionList` |
| `slider/CategoriesSliderCard.tsx` | Summary card inside drawer | `useCategoryCalculationAndValidator.ts`, `categoryConstants.tsx`, `CategoryProgressBar` |
| `slider/AmoutNote.tsx` | Quick-log expense form inside drawer | `categoryValidators.ts`, `types/categorytypes.ts` |
| `slider/EditBudgetLimit.tsx` | Inline monthly limit editor inside drawer | `categoryValidators.ts`, `types/categorytypes.ts` |
| `slider/CategoryTransactionList.tsx` | Transaction history list for the active category with delete action | `categoryCalculations.ts`, `types/categorytypes.ts` |
| `hooks/useCategoryFilterSearch.ts` | Splits filtered categories into `defaultCategories` & `customCategories` using store `searchQuery` | `useCategoryStore` |
| `hooks/useCategorySlider.ts` | Connects drawer state, active category, filtered transactions, and store actions | `useCategoryStore` |
| `hooks/useCategoryCalculationAndValidator.ts` | `useCategoryStats`, `useTotalCategoryStats` | `useCategoryStore`, `types/categorytypes.ts` |
| `constants/categoryConstants.tsx` | `CATEGORY_COLORS`, `SELECTABLE_ICONS`, `getCategoryIconElement`, `normalizeCategoryColor` | `react-icons/hi2` |
| `utils/categoryCalculations.ts` | `getCurrencySymbol`, `formatCurrency`, `formatDateYYYYMMDD`, `calcProgressPercent`, `calcRemaining`, `calcOverspent`, `isOverBudget`, `isBudgetFullyUsed` | `useProfileStore`, `Currency.ts` |
| `utils/categoryValidators.ts` | `validateCategoryName`, `validateAmount` | — |

### 8.8 Transactions Module

All files live under `src/component/Transactions/`:

| Subfolder / File | Role | Connects To |
| :--- | :--- | :--- |
| `page/TransactionsPage.tsx` | Orchestrates header, toolbar, table, and Add/Edit/Receipt/Delete modals | `useCategoryStore`, `useTransactionStore`, `TransactionHeader`, `TransactionNavbar`, `TransactionsTable`, `TransactionFormModal`, `TransactionReceiptModal`, `DeleteTransactionModal` |
| `header/TransactionHeader.tsx` | Page title & description | `TransactionNav.tsx` |
| `header/TransactionNav.tsx` | Transactions breadcrumb | `react-router-dom` |
| `toolbar/TransactionNavbar.tsx` | Search input, filter toggle, Add button, collapsible `TransactionFilterBar` | `TransactionSearch`, `TransactionFilter`, `TransactionButton`, `TransactionFilterBar` |
| `toolbar/TransactionSearch.tsx` | Search input bound to `useTransactionStore.search` | `types/transactiontypes.ts` |
| `toolbar/TransactionFilter.tsx` | Filter toggle button | `types/transactiontypes.ts` |
| `toolbar/TransactionButton.tsx` | "+ Add Transaction" button | `types/transactiontypes.ts` |
| `filter/TransactionFilterBar.tsx` | Filter bar container | `CategoryFilterSelect`, `MethodFilterSelect`, `DateRangeFilter`, `ClearFiltersButton` |
| `filter/CategoryFilterSelect.tsx` | Category dropdown populated from `useCategoryStore.categories` | `useCategoryStore`, `types/transactiontypes.ts` |
| `filter/MethodFilterSelect.tsx` | Payment method dropdown (`Card`, `Cash`, `UPI`, `Bank Transfer`, etc.) | `types/transactiontypes.ts` |
| `filter/DateRangeFilter.tsx` | AntD date range filter | `types/transactiontypes.ts` |
| `filter/ClearFiltersButton.tsx` | Resets active filters | `types/transactiontypes.ts` |
| `table/TransactionsTable.tsx` | Maps `useCategoryStore.transactions` + `categories`, applies search/filters, paginates (6/page), renders AntD `<Table>` | `useCategoryStore`, `categoryCalculations.ts`, `TransactionsTableHeader`, `TransactionRow`, `TransactionEmptyState`, `TransactionsPagination` |
| `table/TransactionsTableHeader.tsx` | Builds AntD column definitions (`getTransactionTableColumns`) | `cells/TitleCell`, `CategoryCell`, `MethodCell`, `DateCell`, `TimeCell`, `AmountCell`, `RowActionsCell` |
| `table/TransactionRow.tsx` | Row click handler (`getTransactionRowProps`) opening receipt modal | `types/transactiontypes.ts` |
| `table/TransactionEmptyState.tsx` | Empty state UI when no transactions match | `antd` |
| `table/cells/*.tsx` | Individual cell renderers (`TitleCell`, `CategoryCell`, `MethodCell`, `DateCell`, `TimeCell`, `AmountCell`, `RowActionsCell`) | `useCategoryStore` (`CategoryCell`), `categoryCalculations.ts` (`AmountCell`, `DateCell`), `types/transactiontypes.ts` |
| `pagination/TransactionsPagination.tsx` | Pagination bar | `PaginationNumberOfPages.tsx`, `PaginationNextOrPrev.tsx` |
| `pagination/PaginationNumberOfPages.tsx` | Shows current range/total items | `types/transactiontypes.ts` |
| `pagination/PaginationNextOrPrev.tsx` | Page controls | `types/transactiontypes.ts` |
| `modals/TransactionFormModal.tsx` | Add or Edit transaction modal writing to `useCategoryStore` | `useCategoryStore`, `categoryCalculations.ts`, `form/TitleField`, `form/AmountStatusRow`, `form/CategoryDateRow`, `form/PaymentMethodField`, `form/NotesTextarea`, `form/TransactionFormActions` |
| `modals/TransactionReceiptModal.tsx` | Receipt preview modal with "Edit" shortcut | `categoryCalculations.ts`, `CategoryCell`, `DateCell`, `MethodCell` |
| `modals/DeleteTransactionModal.tsx` | Delete confirmation modal | `categoryCalculations.ts`, `types/transactiontypes.ts` |

### 8.9 Profile & Settings Module

All files live under `src/component/profile/`:

| Subfolder / File | Role | Connects To |
| :--- | :--- | :--- |
| `page/ProfilePage.tsx` | Handles `/profile/account` & `/profile/appearance` tabs, live currency conversion on currency change, theme/accent application | `useCategoryStore`, `useProfileStore`, `Currency.ts`, `theme.ts`, `ProfileDescription`, `BannerCard`, `Account`, `Appearance` |
| `header/ProfileDescription.tsx` | Page title, `ProfileNav`, and mobile/header `Logout` | `ProfileNav.tsx`, `Logout.tsx`, `types/profiletypes.ts` |
| `header/ProfileNav.tsx` | Profile breadcrumb | `react-router-dom`, `types/profiletypes.ts` |
| `banner/BannerCard.tsx` | Top profile card combining avatar, user details, delete photo, and tab switcher | `AvatarPicture`, `DeleteProfile`, `Identification`, `ProfileTabs` |
| `banner/AvatarPicture.tsx` | Avatar preview & image upload trigger | `hooks/AvatarPicture.ts` |
| `banner/DeleteProfile.tsx` | Remove avatar button & confirmation modal | `hooks/DeleteProfile.ts` |
| `banner/Identification.tsx` | User name/email display & verification badge | `hooks/Identification.ts`, `Verification.tsx` |
| `banner/Verification.tsx` | Profile completeness badge | `hooks/Verification.ts` |
| `banner/ProfileTabs.tsx` | Account / Appearance tab bar | `hooks/ProfileTabs.ts` |
| `Account/Account.tsx` | Account settings layout | `Personalinformation`, `ProfileCompleteness`, `RegionalPreferences` |
| `Account/Personalinformation/*` | `Personalinformation.tsx`, `PersonalInformationHeader.tsx`, `PersonalInformationForm.tsx` (First/Last name, Email, Age, DOB) | `profileCalculations.ts`, `types/profiletypes.ts` |
| `Account/Profilecompleteness/*` | `ProfileCompleteness.tsx`, `ProfileHeader.tsx`, `ProfileProgressChart.tsx` (Recharts ring), `ProfileCompletionList.tsx` | `profileCalculations.ts`, `recharts`, `types/profiletypes.ts` |
| `Account/Regionalcurrency/*` | `RegionalPreferences.tsx`, `RegionalPreferencesHeader.tsx`, `CurrencyTimezoneSelect.tsx` | `profileCalculations.ts`, `types/profiletypes.ts` |
| `Appearance/Appearance.tsx` | Appearance settings layout | `ThemePreferences`, `AccentColor`, `DashboardPreview` |
| `Appearance/ThemePreferences/*` | `ThemePreferences.tsx`, `ThemePreferencesHeader.tsx`, `ThemeSelector.tsx` (Light/Dark/System cards) | `profileCalculations.ts`, `types/profiletypes.ts` |
| `Appearance/AccentColor/*` | `AccentColor.tsx`, `AccentColorHeader.tsx`, `AccentColorPalette.tsx` (10 presets), `CustomColorPicker.tsx` (hex picker) | `theme.ts`, `types/profiletypes.ts` |
| `Appearance/DashboardPreview/DashboardPreview.tsx` | Live preview card reflecting current currency, theme, accent, and category stats | `hooks/DashboardPreview.ts`, `CategoryProgressBar`, `categoryConstants.tsx` |
| `hooks/AvatarPicture.ts` | Validates image (<= 5 MB), orients via EXIF helper, updates `useProfileStore` | `useProfileStore`, `profileCalculations.ts` |
| `hooks/DeleteProfile.ts` | Avatar removal state & confirmation handler | `useProfileStore` |
| `hooks/Identification.ts` | Reads user display fields from `useProfileStore` | `useProfileStore` |
| `hooks/Verification.ts` | Computes completeness status from `useProfileStore` | `useProfileStore`, `profileCalculations.ts` |
| `hooks/ProfileTabs.ts` | Syncs active tab with `/profile/:tab` route param | `react-router-dom`, `types/profiletypes.ts` |
| `hooks/DashboardPreview.ts` | Reads live budget/spent metrics for Appearance preview | `useCategoryStore`, `useProfileStore`, `useCategoryCalculationAndValidator.ts` |
| `utils/Currency.ts` | INR-based `convertCurrency`, `fetchLiveRatesInInr` (with 6h cache & fallback rates), `normalizeCurrencyCode`, `getCurrencySymbol` | `types/profiletypes.ts` |
| `utils/profileCalculations.ts` | `THEME_OPTIONS`, `CURRENCY_OPTIONS`, `TIMEZONE_OPTIONS`, `getInitials`, `formatNameCase`, `calcProfileCompleteness`, `formatProfileCurrency`, `readOrientedImageDataUrl` | `Currency.ts`, `types/profiletypes.ts` |
