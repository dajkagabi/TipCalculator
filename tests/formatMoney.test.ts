import { CURRENCIES } from '../src/constants/currencies';
import { formatMoney } from '../src/utils/formatMoney';

const NBSP = '\u00A0';

describe('formatMoney', () => {
    it('forintot egészként, ezres tagolással mutat', () => {
        expect(formatMoney(14375, CURRENCIES.HUF)).toBe(`14${NBSP}375${NBSP}Ft`);
    });

    it('milliós összeget is tagol', () => {
        expect(formatMoney(1234567, CURRENCIES.HUF)).toBe(
            `1${NBSP}234${NBSP}567${NBSP}Ft`,
        );
    });

    it('ezer alatt nem tesz szóközt a számba', () => {
        expect(formatMoney(999, CURRENCIES.HUF)).toBe(`999${NBSP}Ft`);
    });

    it('a nulla is megjelenik', () => {
        expect(formatMoney(0, CURRENCIES.HUF)).toBe(`0${NBSP}Ft`);
    });

    it('eurót két tizedesjeggyel, vesszővel mutat', () => {
        expect(formatMoney(12.78, CURRENCIES.EUR)).toBe(`12,78${NBSP}€`);
    });

    it('a kerek eurónál is kiírja a két tizedest', () => {
        expect(formatMoney(5, CURRENCIES.EUR)).toBe(`5,00${NBSP}€`);
    });

    it('a tizedes mellett is tagol az egész rész', () => {
        expect(formatMoney(1234.5, CURRENCIES.USD)).toBe(`1${NBSP}234,50${NBSP}$`);
    });
});