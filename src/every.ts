
export function every<T>(fn: (item: T, index: number) => boolean, arr: readonly T[]): boolean {
  for (let i = 0; i < arr.length; i++) {
    if (!fn(arr[i], i)) return false;
  }
  return true;
}
