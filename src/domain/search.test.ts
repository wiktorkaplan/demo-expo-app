import { emptySearch, reduceSearch } from './search';
import type { SearchState } from './types';

const populated: SearchState = {
  query: 'klocki',
  categoryId: 'brakes',
  shouldFocusQuery: true,
};

describe('reduceSearch', () => {
  it('replaces the query from home and asks for focus', () => {
    expect(
      reduceSearch(populated, { type: 'type-on-home', value: 'k' }),
    ).toEqual({
      query: 'k',
      categoryId: 'brakes',
      shouldFocusQuery: true,
    });
  });

  it('selects a category without changing the query or focus', () => {
    expect(
      reduceSearch(populated, {
        type: 'select-category',
        categoryId: 'filters',
      }),
    ).toEqual({
      query: 'klocki',
      categoryId: 'filters',
      shouldFocusQuery: true,
    });
  });

  it('clears only the category', () => {
    expect(reduceSearch(populated, { type: 'clear-category' })).toEqual({
      query: 'klocki',
      categoryId: null,
      shouldFocusQuery: true,
    });
  });

  it('consumes focus and leaves the rest', () => {
    expect(reduceSearch(populated, { type: 'consume-focus' })).toEqual({
      query: 'klocki',
      categoryId: 'brakes',
      shouldFocusQuery: false,
    });
  });

  it('types on the search screen without focusing or clearing the category', () => {
    expect(
      reduceSearch(populated, { type: 'type-on-search', value: 'olej' }),
    ).toEqual({
      query: 'olej',
      categoryId: 'brakes',
      shouldFocusQuery: false,
    });
  });

  it('clears everything', () => {
    expect(reduceSearch(populated, { type: 'clear-all' })).toEqual(emptySearch);
  });
});
