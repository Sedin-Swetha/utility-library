import { find } from '../src/find';

const users = [
  { id: 1, username: 'ram', role: 'admin' },
  { id: 2, username: 'swetha',  role: 'user'  },
  { id: 3, username: 'saran',     role: 'user'  },
];
describe('find — predicate branch', () => {
  it('finds by predicate', () => {
    expect(find(users, u => u.id === 1)).toEqual(users[0]);
  });

  it('returns undefined when predicate never matches', () => {
    expect(find(users, u => u.id === 999)).toBeUndefined();
  });

  it('returns the first match when multiple qualify', () => {
    expect(find(users, u => u.role === 'user')).toEqual(users[1]);
  });

  it('returns undefined for empty array', () => {
    expect(find([], () => true)).toBeUndefined();
  });

  it('does NOT mutate the original array', () => {
    const copy = [...users];
    find(users, u => u.id === 1);
    expect(users).toEqual(copy);
  });
});


describe('find — key-value branch', () => {
  it('finds by key-value pair', () => {
    expect(find(users, 'username', 'ram')).toEqual(users[0]);
  });

  it('returns undefined when key-value pair is not found', () => {
    expect(find(users, 'username', 'nobody')).toBeUndefined();
  });

  it('works with numeric values', () => {
    expect(find(users, 'id', 3)).toEqual(users[2]);
  });

  it('returns undefined for empty array', () => {
    expect(find([], 'id', 1)).toBeUndefined();
  });

  it('does NOT mutate the original array', () => {
    const copy = [...users];
    find(users, 'id', 1);
    expect(users).toEqual(copy);
  });
});
