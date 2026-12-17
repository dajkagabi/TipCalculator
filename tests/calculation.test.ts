import { calculateTip } from '../src/utils/calculation';

describe('calculateTip', () => {
    it('kiszámolja a borravalót, az összeget és a fejenkénti részt (HUF)', () => {
        const result = calculateTip(12500, 15, 2, 0);

        expect(result.tipAmount).toBe(1875);
        expect(result.totalAmount).toBe(14375);
        // 7187,5 felfelé kerekítve
        expect(result.perPersonAmount).toBe(7188);
    });

    it('euróban két tizedesre kerekít', () => {
        const result = calculateTip(33.33, 15, 3, 2);

        expect(result.tipAmount).toBe(5);
        expect(result.totalAmount).toBe(38.33);
        expect(result.perPersonAmount).toBe(12.78);
    });

    it('0% borravalónál a borravaló 0', () => {
        const result = calculateTip(10000, 0, 1, 0);

        expect(result.tipAmount).toBe(0);
        expect(result.totalAmount).toBe(10000);
    });

    it('0 összegű számlánál minden 0', () => {
        const result = calculateTip(0, 15, 2, 0);

        expect(result).toEqual({ tipAmount: 0, totalAmount: 0, perPersonAmount: 0 });
    });

    it('hibát dob, ha a létszám 0', () => {
        expect(() => calculateTip(1000, 10, 0, 0)).toThrow();
    });

    it('hibát dob, ha a létszám negatív', () => {
        expect(() => calculateTip(1000, 10, -2, 0)).toThrow();
    });
});
