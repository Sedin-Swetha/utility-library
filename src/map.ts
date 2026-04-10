
export function map<T, U>(fn: (item: T, index: number) => U, arr: readonly T[]): U[] {
  const result: U[] = [];
  for (let i = 0; i < arr.length; i++) {
    result[i] = fn(arr[i], i);
  }
  return result;
}
