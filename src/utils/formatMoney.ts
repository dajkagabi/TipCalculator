import type { CurrencyInfo } from '../types';

// Törhetetlen szóköz: a szám és a szimbólum nem szakad szét két sorba
const NBSP = '\u00A0';

/**
 * Pénzösszeg szöveggé alakítása a pénznem szabályai szerint.
 * 14375 + HUF -> "14 375 Ft", 12.78 + EUR -> "12,78 €"
 */
export const formatMoney = (amount: number, currency: CurrencyInfo): string => {
    const fixed = amount.toFixed(currency.decimals);
    const [integerPart = '0', decimalPart] = fixed.split('.');

    // Ezres tagolás: minden három számjegy elé törhetetlen szóköz
    const grouped = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
    const number = decimalPart ? `${grouped},${decimalPart}` : grouped;

    return `${number}${NBSP}${currency.symbol}`;
};