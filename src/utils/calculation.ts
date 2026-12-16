import type { CalculationResult } from '../types';

// Kerekítés a megadott tizedesjegyre (HUF: 0, EUR: 2)
const roundTo = (value: number, decimals: number): number => {
    const factor = 10 ** decimals;
    return Math.round(value * factor) / factor;
};

/**
 * A függvény célja,
 * hogy kiszámolja a borravalót, a teljes összeget és az egy főre jutó összeget.
 * A decimals a pénznem tizedesjegyeinek száma (pl. HUF: 0, EUR: 2).
 */
export const calculateTip = (
    billAmount: number,
    tipPercentage: number,
    peopleCount: number,
    decimals: number,
): CalculationResult => {

    if (peopleCount <= 0) {
        throw new Error('People count must be greater than 0.');
    }

    const tipAmount = roundTo((billAmount * tipPercentage) / 100, decimals);
    const totalAmount = roundTo(billAmount + tipAmount, decimals);
    const perPersonAmount = roundTo(totalAmount / peopleCount, decimals);

    return {
        tipAmount,
        totalAmount,
        perPersonAmount,
    };
};
