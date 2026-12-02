import type {
  CurrencyRatesMap,
  CurrencyRatesState,
  SupportedCurrency,
} from '../../../types/profiletypes';

export const BASE_CURRENCY: SupportedCurrency = 'INR';

export const SUPPORTED_CURRENCIES: SupportedCurrency[] = [
  'USD',
  'INR',
  'EUR',
  'GBP',
];

// Latest reference rates (2 December 2026) used as fallback until live API loads.
export const FALLBACK_RATES_IN_INR: CurrencyRatesMap = {
  INR: 1,
  USD: 92.9318,
  EUR: 100.9348,
  GBP: 120.9579,
};

const CURRENCY_RATES_STORAGE_KEY = 'expense-tracker-inr-rates';
const RATES_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

const CURRENCY_CODE_MAP: Record<string, SupportedCurrency> = {
  USD: 'USD',
  INR: 'INR',
  EUR: 'EUR',
  GBP: 'GBP',
  'USD ($)': 'USD',
  'INR (₹)': 'INR',
  'EUR (€)': 'EUR',
  'GBP (£)': 'GBP',
};

const CURRENCY_SYMBOL_MAP: Record<SupportedCurrency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
  GBP: '£',
};

let inflightFetch: Promise<CurrencyRatesState> | null = null;

export function normalizeCurrencyCode(code?: string | null): SupportedCurrency {
  const key = (code || '').trim();
  if (CURRENCY_CODE_MAP[key]) return CURRENCY_CODE_MAP[key];
  const upper = key.toUpperCase();
  if (upper.includes('INR') || key.includes('₹')) return 'INR';
  if (upper.includes('EUR') || key.includes('€')) return 'EUR';
  if (upper.includes('GBP') || key.includes('£')) return 'GBP';
  return 'USD';
}

export function getCurrencySymbol(code?: string | null): string {
  return CURRENCY_SYMBOL_MAP[normalizeCurrencyCode(code)];
}

function isValidRatesMap(rates: unknown): rates is CurrencyRatesMap {
  if (!rates || typeof rates !== 'object') return false;
  const record = rates as Record<string, unknown>;
  return SUPPORTED_CURRENCIES.every(
    (c) => typeof record[c] === 'number' && Number.isFinite(record[c]) && (record[c] as number) > 0
  );
}

export function getCurrencyRatesState(): CurrencyRatesState {
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(CURRENCY_RATES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CurrencyRatesState>;
        if (parsed && isValidRatesMap(parsed.ratesInInr)) {
          return {
            base: 'INR',
            ratesInInr: { ...parsed.ratesInInr, INR: 1 },
            updatedAt: Number(parsed.updatedAt) || 0,
            source: parsed.source === 'live' ? 'live' : 'fallback',
          };
        }
      }
    } catch {
      // Ignore storage errors and return fallback rates.
    }
  }

  return {
    base: 'INR',
    ratesInInr: { ...FALLBACK_RATES_IN_INR },
    updatedAt: 0,
    source: 'fallback',
  };
}

export function getRatesInInr(): CurrencyRatesMap {
  return getCurrencyRatesState().ratesInInr;
}

function saveRatesState(state: CurrencyRatesState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CURRENCY_RATES_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors when localStorage is unavailable.
  }
}

function buildInrRatesFromApiResponse(
  apiRatesFromInr: Record<string, unknown>
): CurrencyRatesMap | null {
  const usdPerInr = Number(apiRatesFromInr.USD);
  const eurPerInr = Number(apiRatesFromInr.EUR);
  const gbpPerInr = Number(apiRatesFromInr.GBP);

  if (
    !Number.isFinite(usdPerInr) ||
    !Number.isFinite(eurPerInr) ||
    !Number.isFinite(gbpPerInr) ||
    usdPerInr <= 0 ||
    eurPerInr <= 0 ||
    gbpPerInr <= 0
  ) {
    return null;
  }

  return {
    INR: 1,
    USD: Number((1 / usdPerInr).toFixed(4)),
    EUR: Number((1 / eurPerInr).toFixed(4)),
    GBP: Number((1 / gbpPerInr).toFixed(4)),
  };
}

async function fetchRatesFromProvider(url: string): Promise<CurrencyRatesMap | null> {
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = (await res.json()) as { rates?: Record<string, unknown> };
  if (!data?.rates) return null;
  return buildInrRatesFromApiResponse(data.rates);
}

export async function fetchLiveRatesInInr(
  force = false
): Promise<CurrencyRatesState> {
  const cached = getCurrencyRatesState();
  const isFresh =
    cached.source === 'live' &&
    Date.now() - cached.updatedAt < RATES_CACHE_TTL_MS;

  if (!force && isFresh) return cached;
  if (inflightFetch) return inflightFetch;

  inflightFetch = (async () => {
    const endpoints = [
      'https://open.er-api.com/v6/latest/INR',
      'https://api.frankfurter.dev/v1/latest?base=INR&symbols=USD,EUR,GBP',
    ];

    for (const url of endpoints) {
      try {
        const ratesInInr = await fetchRatesFromProvider(url);
        if (ratesInInr) {
          const nextState: CurrencyRatesState = {
            base: 'INR',
            ratesInInr,
            updatedAt: Date.now(),
            source: 'live',
          };
          saveRatesState(nextState);
          return nextState;
        }
      } catch {
        // Try next provider on network failure.
      }
    }

    return cached;
  })().finally(() => {
    inflightFetch = null;
  });

  return inflightFetch;
}

/**
 * Converts an amount from `fromCurrency` to `toCurrency` via INR as base currency.
 *   1. amountInInr = amount * ratesInInr[fromCurrency]
 *   2. converted   = amountInInr / ratesInInr[toCurrency]
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  ratesInInr?: CurrencyRatesMap
): number {
  const from = normalizeCurrencyCode(fromCurrency);
  const to = normalizeCurrencyCode(toCurrency);
  if (from === to || !Number.isFinite(amount)) return amount;

  const rates = ratesInInr ?? getRatesInInr();
  const amountInInr = amount * rates[from];
  const converted = amountInInr / rates[to];
  return Math.round(converted * 100) / 100;
}

export const Currency = {
  BASE_CURRENCY,
  SUPPORTED_CURRENCIES,
  FALLBACK_RATES_IN_INR,
  normalizeCurrencyCode,
  getCurrencySymbol,
  getCurrencyRatesState,
  getRatesInInr,
  fetchLiveRatesInInr,
  convertCurrency,
};

export default Currency;
