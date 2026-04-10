import { every } from '../src/every';

describe('every', () => {
  it('should return true only if all elements match predicate', () => {
    const nums = [2, 4, 6];
    const result = every(x => x % 2 === 0, nums);
    expect(result).toBe(true);
  });

  it('should return false if any element does not match', () => {
    const nums = [1, 2, 3];
    const result = every(x => x > 2, nums);
    expect(result).toBe(false);
  });

  it('should pass index to predicate', () => {
    const nums = [1, 2, 3];
    const result = every((_, i) => i < 5, nums);
    expect(result).toBe(true);
  });

  it('should short-circuit on first failure', () => {
    const nums = [1, 2, 3, 4, 5];
    let callCount = 0;
    every(x => {
      callCount++;
      return x < 3;
    }, nums);
    expect(callCount).toBe(3); 
  });

  it('should return true for empty array', () => {
    const result = every(x => x > 10, []);
    expect(result).toBe(true);
  });

  it('should work with objects', () => {
    const nums = [1, 2, 3];
    const result = every(val => val > 0, nums);
    expect(result).toBe(true);
  });

  it('should not mutate the original array', () => {
    const original = [1, 2, 3];
    const copy = [...original];
    every(x => x > 0, original);
    expect(original).toEqual(copy);
  });

  it('should return false when first element fails', () => {
    const nums = [-1, 2, 3];
    const result = every(x => x > 0, nums);
    expect(result).toBe(false);
  });

  it('should check all elements when all pass', () => {
    let callCount = 0;
    every(x => {
      callCount++;
      return x > 0;
    }, [1, 2, 3]);
    expect(callCount).toBe(3); 
  });

  it('should work with complex conditions', () => {
    const data = [
      { id: 1, active: true },
      { id: 2, active: true },
      { id: 3, active: true }
    ];
    const result = every(item => item.active, data);
    expect(result).toBe(true);
  });

  it('should fail if single element does not match', () => {
    const data = [
      { id: 1, active: true },
      { id: 2, active: false },
      { id: 3, active: true }
    ];
    const result = every(item => item.active, data);
    expect(result).toBe(false);
  });
});
