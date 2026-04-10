
export function reduceRight<T, U>(
  fn: (acc: U, item: T, index: number) => U,
  initial: U,
  arr: readonly T[]
): U {
  let acc = initial;
  for (let i = arr.length - 1; i >= 0; i--) {
    acc = fn(acc, arr[i], i);
  }
  return acc;
}
