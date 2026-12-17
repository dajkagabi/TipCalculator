import { parseNumberInput, sanitizeNumberInput } from '../src/utils/sanitizeNumberInput';
describe('sanitizeNumberInput', () => {
    it.each([
        ['', ''],
        ['0', '0'],
        ['12', '12'],
        // vessző -> pont
        ['12,5', '12.5'],
        // mínusz eldobva
        ['-5', '5'],
        // betűk eldobva
        ['abc', ''],
        // betű a szám közben
        ['12a3', '123'],
        // csak egy tizedespont
        ['1.2.3', '1.23'],
        // gépelés közben maradhat a pont
        ['12.', '12.'],
    ])('"%s" -> "%s"', (input, expected) => {
        expect(sanitizeNumberInput(input)).toBe(expected);
    });
});

describe('parseNumberInput', () => {
    it('üres mezőnél null-t ad (nem 0-t)', () => {
        expect(parseNumberInput('')).toBeNull();
    });

    it('csak pontnál null-t ad', () => {
        expect(parseNumberInput('.')).toBeNull();
    });

    it('a szándékosan beírt nulla 0', () => {
        expect(parseNumberInput('0')).toBe(0);
    });

    it('tizedes számot is felismer', () => {
        expect(parseNumberInput('12.5')).toBe(12.5);
    });

    it('a pontra végződő szám is működik', () => {
        expect(parseNumberInput('12.')).toBe(12);
    });

    it('negatív számra null-t ad', () => {
        expect(parseNumberInput('-5')).toBeNull();
    });

    it('szövegre null-t ad', () => {
        expect(parseNumberInput('abc')).toBeNull();
    });
});
