// Pénznemek, amiket a felhasználó választhat.
export type Currency = 'HUF' | 'EUR' | 'USD' | 'GBP' | 'CHF' | 'PLN' | 'CZK' | 'RON';

// Egy pénznem adatlapja: kód, szimbólum, név, tizedesjegyek száma
export interface CurrencyInfo {
    code: Currency;
    symbol: string;
    name: string;
    decimals: number;
}

// A gyorsgombok értékei. Az egyedi borravaló bármilyen szám lehet.
export type TipPreset = 10 | 15 | 20;

export interface CalculationResult {
    tipAmount: number;
    totalAmount: number;
    perPersonAmount: number;
}

export interface HistoryItem {
    id: string;
    billAmount: number;
    // bármilyen szám lehet, mert van egyedi borravaló
    tipPercentage: number;
    peopleCount: number;
    currency: Currency;
    result: CalculationResult;
    createdAt: string;
}
