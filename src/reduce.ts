
export function reduce<T, U>(
  fn: (acc: U, item: T, index: number) => U,
  initial: U,
  arr: readonly T[]
): U {
  let acc = initial;
  for (let i = 0; i < arr.length; i++) {
    acc = fn(acc, arr[i], i);
  }
  return acc;
}
