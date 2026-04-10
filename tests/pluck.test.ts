import { pluck } from '../src/pluck';

const data = [
  { id: 1, info: { email: 's@test.com', nested: { code: 'A' } }, tags: ['dev'] },
  { id: 2, info: { email: 'a@test.com', nested: { code: 'B' } }, tags: ['hr']  },
];

describe('pluck — simple property', () => {
  it('extracts a top-level property', () => {
    expect(pluck('id', data)).toEqual([1, 2]);
  });

  it('extracts array-valued properties', () => {
    expect(pluck('tags', data)).toEqual([['dev'], ['hr']]);
  });

  it('returns empty array for empty input', () => {
    expect(pluck('id', [])).toEqual([]);
  });

  it('returns undefined for missing property', () => {
    expect(pluck('missing' as never, data)).toEqual([undefined, undefined]);
  });

  it('does NOT mutate the original array', () => {
    const copy = JSON.parse(JSON.stringify(data));
    pluck('id', data);
    expect(data).toEqual(copy);
  });
});

describe('pluck — deep path', () => {
  it('extracts a 2-level deep path', () => {
    expect(pluck('info.email', data)).toEqual(['s@test.com', 'a@test.com']);
  });

  it('extracts a 3-level deep path', () => {
    expect(pluck('info.nested.code', data)).toEqual(['A', 'B']);
  });

  it('returns undefined when an intermediate key is null/undefined', () => {
    const broken = [{ info: null as unknown as { email: string } }];
    expect(pluck('info.email', broken)).toEqual([undefined]);
  });

  it('returns empty array for empty input', () => {
    expect(pluck('info.email', [])).toEqual([]);
  });

  it('does NOT mutate the original array', () => {
    const copy = JSON.parse(JSON.stringify(data));
    pluck('info.email', data);
    expect(data).toEqual(copy);
  });
});


describe('pluck — multi-key picker', () => {
  it('picks multiple top-level keys', () => {
    expect(pluck(['id', 'tags'], data)).toEqual([
      { id: 1, tags: ['dev'] },
      { id: 2, tags: ['hr'] },
    ]);
  });
  it('returns undefined when dot-notation key inside array has null intermediate', () => {
  const broken = [{ id: 1, info: null as unknown as { email: string } }];
  expect(pluck(['id', 'info.email'], broken)).toEqual([
    { id: 1, 'info.email': undefined }
  ]);
});
  it('picks a dot-notation key inside an array of keys', () => {
  expect(pluck(['id', 'info.email'], data)).toEqual([
    { id: 1, 'info.email': 's@test.com' },
    { id: 2, 'info.email': 'a@test.com' },
  ]);
});
  it('picks a single key in array form', () => {
    expect(pluck(['id'], data)).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it('returns empty array for empty input', () => {
    expect(pluck(['id', 'tags'], [])).toEqual([]);
  });

  it('does NOT mutate the original array', () => {
    const copy = JSON.parse(JSON.stringify(data));
    pluck(['id', 'tags'], data);
    expect(data).toEqual(copy);
  });
  
});
