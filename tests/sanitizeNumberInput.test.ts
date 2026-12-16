import { parseNumberInput, sanitizeNumberInput } from '../src/utils/sanitizeNumberInput';
describe('sanitizeNumberInput', () => {
    it.each([
        ['', ''],
        ['0', '0'],
        ['12', '12'],
        ['12,5', '12.5'],   // vessző -> pont
        ['-5', '5'],        // mínusz eldobva
        ['abc', ''],        // betűk eldobva
        ['12a3', '123'],    // betű a szám közben
        ['1.2.3', '1.23'],  // csak egy tizedespont
        ['12.', '12.'],     // gépelés közben maradhat a pont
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
