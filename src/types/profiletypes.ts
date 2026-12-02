export type ProfileTab = "account" | "appearance";

export type ProfileTabKey = "account" | "appearance";

export type SupportedCurrency = "USD" | "INR" | "EUR" | "GBP";

export type CurrencyRatesMap = Record<SupportedCurrency, number>;

export interface CurrencyRatesState {
  base: "INR";
  ratesInInr: CurrencyRatesMap;
  updatedAt: number;
  source: "live" | "fallback";
}

export interface AccountSettings {
  firstName: string;
  lastName: string;
  fullName?: string;
  email: string;
  age?: number | null;
  dateOfBirth?: string | null;
  currency: string;
  timezone: string;
  avatarUrl?: string | null;
}

export interface AppearanceSettings {
  theme: "light" | "dark" | "system";
  accent: string;
}

export interface AccountFormValues {
  firstName: string;
  lastName: string;
  email: string;
  age: string;
  dateOfBirth: string;
  currency: string;
  timezone: string;
  avatarUrl?: string | null;
}

export interface AccountProps {
  values: AccountFormValues;
  onChange: <K extends keyof AccountFormValues>(
    key: K,
    value: AccountFormValues[K]
  ) => void;
}

export interface ProfileCompletenessProps {
  values: AccountFormValues;
}

export interface ProfileHeaderProps {
  statusText: string;
}

export interface ProfileProgressProps {
  percent: number;
}

export interface ProfileCompletionItem {
  label: string;
  done: boolean;
}

export interface ProfileCompletionListProps {
  items: ProfileCompletionItem[];
}

export interface AppearanceProps {
  values: AppearanceSettings;
  onChange: <K extends keyof AppearanceSettings>(
    key: K,
    value: AppearanceSettings[K]
  ) => void;
}

export interface ThemePreferencesHeaderProps {
  value: AppearanceSettings["theme"];
}

export interface ThemePreferencesProps {
  value: AppearanceSettings["theme"];
  onChange: (theme: AppearanceSettings["theme"]) => void;
}

export interface AccentColorValueProps {
  value: string;
  onChange: (accent: string) => void;
}

export interface ProfileCardProps {
  className?: string;
}
