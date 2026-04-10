
export interface Lens<S, A> {
  readonly _path: readonly string[];
  readonly _type: 'Lens';
  readonly __phantom?: { _S: S; _A: A };
}

export function lens<S, A = unknown>(path: string): Lens<S, A> {
  return {
    _path: path.split('.'),
    _type: 'Lens',
  };
}

export function view<S, A>(l: Lens<any, A>, structure: S): A | undefined {
  let current: unknown = structure;
  for (const key of l._path) {
    if (current === null || current === undefined) return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return current as A;
}


export function set<S, A>(l: Lens<any, A>, value: A, structure: S): S {
  return setIn(l._path, value, structure) as S;
}

function setIn(path: readonly string[], value: unknown, current: unknown): unknown {
  if (path.length === 0) return value;

  const [head, ...tail] = path;
  const obj = (current !== null && current !== undefined ? current : {}) as Record<string, unknown>;

  return {
    ...obj,
    [head]: setIn(tail, value, obj[head]),
  };
}
