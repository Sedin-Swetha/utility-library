import { reduce } from '../src/reduce';

describe('reduce', () => {
  it('should reduce array from left to right', () => {
    const nums = [1, 2, 3];
    const result = reduce((acc, val) => acc + val, 0, nums);
    expect(result).toBe(6);
  });

  it('should not mutate the original array', () => {
    const original = [1, 2, 3];
    const copy = [...original];
    reduce((acc, val) => acc + val, 0, original);
    expect(original).toEqual(copy);
  });

  it('should handle empty array', () => {
    const result = reduce((acc, val) => acc + val, 100, []);
    expect(result).toBe(100);
  });

  it('should handle null and undefined inputs', () => {
    const data = [null, undefined, 1, 2];
    const result = reduce((acc, val) => acc + (val || 0), 0, data);
    expect(result).toBe(3);
  });
});
