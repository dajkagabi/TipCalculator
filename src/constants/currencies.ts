import type { Currency, CurrencyInfo } from '@/types';

export const CURRENCIES: Record<Currency, CurrencyInfo> = {
    HUF: { code: 'HUF', symbol: 'Ft',  name: 'Magyar forint',   decimals: 0 },
    EUR: { code: 'EUR', symbol: '€',   name: 'Euró',            decimals: 2 },
    USD: { code: 'USD', symbol: '$',   name: 'Amerikai dollár', decimals: 2 },
    GBP: { code: 'GBP', symbol: '£',   name: 'Angol font',      decimals: 2 },
    CHF: { code: 'CHF', symbol: 'CHF', name: 'Svájci frank',    decimals: 2 },
    PLN: { code: 'PLN', symbol: 'zł',  name: 'Lengyel zloty',   decimals: 2 },
    CZK: { code: 'CZK', symbol: 'Kč',  name: 'Cseh korona',     decimals: 2 },
    RON: { code: 'RON', symbol: 'lei', name: 'Román lej',       decimals: 2 },
};

// A választóban megjelenő pénznemek adatlapjai
export const CURRENCY_LIST: CurrencyInfo[] = Object.values(CURRENCIES);

export const DEFAULT_CURRENCY: Currency = 'HUF';
