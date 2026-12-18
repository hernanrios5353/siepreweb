import { describe, expect, it } from 'vitest';
import { formatCurrency } from './formatters';
describe('formatCurrency', () => {
    it('formatea en soles peruanos con 2 decimales', () => {
        const result = formatCurrency(12.5);
        expect(result).toContain('12.50');
        expect(result).toMatch(/S\/|PEN/);
    });
    it('usa separador de miles', () => {
        const result = formatCurrency(1234.56);
        expect(result).toContain('1,234.56');
    });
    it('formatea cero', () => {
        const result = formatCurrency(0);
        expect(result).toContain('0.00');
    });
});
