import useProfileStore from '../../../store(Zustand)/useProfileStore';
import Currency from '../../profile/utils/Currency';

export function formatCurrency(amount: number, currency?: string): string {
  const activeCurrency = Currency.normalizeCurrencyCode(
    currency ?? useProfileStore.getState().account?.currency
  );
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: activeCurrency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatTrendPercent(value: number): string {
  const abs = Math.abs(value).toFixed(1);
  if (value > 0) return `+${abs}%`;
  if (value < 0) return `-${abs}%`;
  return '0.0%';
}
