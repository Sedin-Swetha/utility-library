import { filter } from '../src/filter';

describe('filter', () => {
  it('should return only elements matching the predicate', () => {
    const nums = [1, 2, 3, 4, 5];
    const result = filter(x => x > 2, nums);
    expect(result).toEqual([3, 4, 5]);
  });

  it('should not mutate the original array', () => {
    const original = [1, 2, 3, 4, 5];
    const copy = [...original];
    filter(x => x > 2, original);
    expect(original).toEqual(copy);
  });

  it('should handle empty array', () => {
    const result = filter(x => x > 2, []);
    expect(result).toEqual([]);
  });

  it('should handle null and undefined inputs', () => {
    const data = [null, undefined, 1, 2];
    const result = filter(x => x != null && x > 1, data);
    expect(result).toEqual([2]);
  });
});

  it('should filter with complex predicates', () => {
    const data = [
      { id: 1, score: 85 },
      { id: 2, score: 92 },
      { id: 3, score: 78 }
    ];
    const result = filter(item => item.score >= 85, data);
    expect(result).toEqual([
      { id: 1, score: 85 },
      { id: 2, score: 92 }
    ]);
  });

  it('should handle single element array', () => {
    const result = filter(x => x > 5, [10]);
    expect(result).toEqual([10]);
  });

  it('should short-circuit is efficient', () => {
    let callCount = 0;
    const data = [1, 2, 3, 4, 5];
    filter((x) => {
      callCount++;
      return x > 2;
    }, data);
    expect(callCount).toBe(5); 
  });

