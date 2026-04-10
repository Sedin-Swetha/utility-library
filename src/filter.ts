
export function filter<T>(fn: (item: T, index: number) => boolean, arr: readonly T[]): T[] {
  const result: T[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (fn(arr[i], i)) {
      result.push(arr[i]);
    }
  }
  return result;
}
