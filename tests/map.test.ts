import { map } from '../src/map';

describe('map', () => {
  it('should transform every element in the array', () => {
    const nums = [1, 2, 3];
    const result = map(x => x * 2, nums);
    expect(result).toEqual([2, 4, 6]);
  });

  it('should not mutate the original array', () => {
    const original = [1, 2, 3];
    const copy = [...original];
    map(x => x * 2, original);
    expect(original).toEqual(copy);
  });

  it('should handle empty array', () => {
    const result = map(x => x * 2, []);
    expect(result).toEqual([]);
  });

  it('should handle null and undefined inputs', () => {
    const data = [null, undefined, 1];
    const result = map(x => (x == null ? 0 : x * 2), data);
    expect(result).toEqual([0, 0, 2]);
  });
});
