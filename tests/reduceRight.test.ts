import { reduceRight } from '../src/reduceRight';

describe('reduceRight', () => {
  it('should reduce array from right to left', () => {
    const nums = [1, 2, 3];
    const result = reduceRight((acc, val) => acc - val, 10, nums);
    expect(result).toBe(4);
  });

  it('should not mutate the original array', () => {
    const original = [1, 2, 3];
    const copy = [...original];
    reduceRight((acc, val) => acc - val, 10, original);
    expect(original).toEqual(copy);
  });

  it('should handle empty array', () => {
    const result = reduceRight((acc, val) => acc + val, 100, []);
    expect(result).toBe(100);
  });

  it('should handle null and undefined inputs', () => {
    const data = [null, undefined, 1, 2];
    const result = reduceRight((acc, val) => acc + (val || 0), 0, data);
    expect(result).toBe(3);
  });
});

  it('should handle single element', () => {
    const result = reduceRight((acc, val) => acc + val, 10, [5]);
    expect(result).toBe(15);
  });

  it('should reverse array through reduceRight', () => {
    const nums = [1, 2, 3, 4, 5];
    const result = reduceRight((acc: number[], val) => [...acc, val], [] as number[], nums);
    expect(result).toEqual([5, 4, 3, 2, 1]);
  });

  it('should work with objects as accumulator', () => {
    const data = [
      { id: 1, value: 'a' },
      { id: 2, value: 'b' },
      { id: 3, value: 'c' }
    ];
    const result = reduceRight((acc, item) => ({
      ...acc,
      [item.id]: item.value
    }), {}, data);
    expect(result).toEqual({ '1': 'a', '2': 'b', '3': 'c' });
  });

