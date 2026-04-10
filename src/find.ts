
export function find<T>(arr: readonly T[], predicate: (item: T, index: number) => boolean): T | undefined;
export function find<T extends Record<string, unknown>>(
  arr: readonly T[],
  key: string,
  value: unknown
): T | undefined;


export function find<T>(
  arr: readonly T[],
  predicateOrKey: ((item: T, index: number) => boolean) | string,
  value?: unknown
): T | undefined {
 
  if (typeof predicateOrKey === 'function') {
   
    for (let i = 0; i < arr.length; i++) {
      if (predicateOrKey(arr[i], i)) return arr[i];
    }
    return undefined;
  } else {
 
    const key = predicateOrKey;
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i] as Record<string, unknown>;
      if (item[key] === value) return arr[i];
    }
    return undefined;
  }
}
