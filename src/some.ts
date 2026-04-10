
export function some<T>(fn: (item: T, index: number) => boolean, arr: readonly T[]): boolean {
  for (let i = 0; i < arr.length; i++) {
    if (fn(arr[i], i)) return true;
  }
  return false;
}
