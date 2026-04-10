type DeepValue<T, Path extends string> =
  Path extends `${infer Key}.${infer Rest}`
    ? Key extends keyof T
      ? DeepValue<T[Key], Rest>
      : never
    : Path extends keyof T
    ? T[Path]
    : never;


function resolvePath(current: unknown, path: string): unknown {
  const parts = path.split('.');
  for (const part of parts) {
    if (current === null || current === undefined) return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

export function pluck<T, Path extends string>(
  path: Path,
  arr: readonly T[]
): DeepValue<T, Path>[];

export function pluck<T, K extends keyof T>(
  keys: readonly (K | string)[],
  arr: readonly T[]
): Pick<T, K>[];

export function pluck<T>(
  pathOrKeys: string | readonly string[],
  arr: readonly T[]
): unknown[] {
  if (Array.isArray(pathOrKeys)) {
    return arr.map((item) => {
      const result: Record<string, unknown> = {};
      for (const key of pathOrKeys) {
        if (typeof key === 'string' && key.includes('.')) {
          result[key] = resolvePath(item, key);
        } else {
          result[key] = (item as Record<string, unknown>)[key];
        }
      }
      return result;
    });
  }

  const path = pathOrKeys as string;

  if (path.includes('.')) {
  
    const parts = path.split('.');
    return arr.map((item) => {
      let current: unknown = item;
      for (const part of parts) {
        if (current === null || current === undefined) return undefined;
        current = (current as Record<string, unknown>)[part];
      }
      return current;
    });
  }

  return arr.map((item) => (item as Record<string, unknown>)[path]);
}
