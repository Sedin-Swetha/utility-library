import { lens, view, set } from '../src/lens';

const user = {
  id: 1,
  profile: {
    name: 'Suriya',
    settings: { theme: 'light', fontSize: 14 },
  },
};


describe('lens + view', () => {
  it('reads a 1-level deep value', () => {
    const idLens = lens<typeof user, number>('id');
    expect(view(idLens, user)).toBe(1);
  });

  it('reads a 2-level deep value', () => {
    const nameLens = lens<typeof user, string>('profile.name');
    expect(view(nameLens, user)).toBe('Suriya');
  });

  it('reads a 3-level deep value', () => {
    const themeLens = lens<typeof user, string>('profile.settings.theme');
    expect(view(themeLens, user)).toBe('light');
  });

  it('returns undefined for a missing key at depth 1', () => {
    const l = lens<typeof user, unknown>('missing');
    expect(view(l, user)).toBeUndefined();
  });

  it('returns undefined when an intermediate key is null', () => {
    const obj = { a: null as unknown as { b: string } };
    const l = lens<typeof obj, string>('a.b');
    expect(view(l, obj)).toBeUndefined();
  });

  it('returns undefined when an intermediate key is undefined', () => {
    const obj = { a: undefined as unknown as { b: string } };
    const l = lens<typeof obj, string>('a.b');
    expect(view(l, obj)).toBeUndefined();
  });
});

describe('lens + set', () => {
  it('sets a 1-level deep value', () => {
    const idLens = lens<typeof user, number>('id');
    const updated = set(idLens, 99, user);
    expect(updated.id).toBe(99);
  });

  it('sets a 3-level deep value', () => {
    const themeLens = lens<typeof user, string>('profile.settings.theme');
    const updated = set(themeLens, 'dark', user);
    expect(updated.profile.settings.theme).toBe('dark');
  });

  it('does NOT mutate the original structure', () => {
    const themeLens = lens<typeof user, string>('profile.settings.theme');
    set(themeLens, 'dark', user);
    expect(user.profile.settings.theme).toBe('light');
  });

  it('returns a NEW object reference at every level', () => {
    const themeLens = lens<typeof user, string>('profile.settings.theme');
    const updated = set(themeLens, 'dark', user);
    expect(updated).not.toBe(user);
    expect(updated.profile).not.toBe(user.profile);
    expect(updated.profile.settings).not.toBe(user.profile.settings);
  });

  it('creates intermediate objects if path does not exist', () => {
    const empty = {} as { a?: { b?: string } };
    const l = lens<typeof empty, string>('a.b');
    const result = set(l, 'hello', empty);
    expect((result as { a: { b: string } }).a.b).toBe('hello');
  });

  it('preserves sibling keys that are not targeted', () => {
    const themeLens = lens<typeof user, string>('profile.settings.theme');
    const updated = set(themeLens, 'dark', user);
    expect(updated.profile.settings.fontSize).toBe(14);
    expect(updated.profile.name).toBe('Suriya');
    expect(updated.id).toBe(1);
  });

  it('handles setting a value on a deeply nested path with null intermediate', () => {
    const obj = { a: null as unknown as { b: string } };
    const l = lens<typeof obj, string>('a.b');
    const result = set(l, 'val', obj);
    expect((result as { a: { b: string } }).a.b).toBe('val');
  });
});
