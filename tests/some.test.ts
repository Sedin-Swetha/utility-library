import { some } from '../src/some';

describe('some', () => {
  it('returns true if at least one element matches', () => {
    expect(some(x => x > 3, [1, 2, 4])).toBe(true);
  });

  it('returns false if no element matches', () => {
    expect(some(x => x > 10, [1, 2, 3])).toBe(false);
  });

  it('returns false for empty array', () => {
    expect(some(() => true, [])).toBe(false);
  });

  it('short-circuits on first match', () => {
    const calls: number[] = [];
    some((x) => { calls.push(x); return x === 2; }, [1, 2, 3, 4]);
    expect(calls).toEqual([1, 2]); 
  });
});