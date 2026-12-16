import type { SearchState } from './types';

export type SearchAction =
  | { type: 'type-on-home'; value: string }
  | { type: 'type-on-search'; value: string }
  | { type: 'select-category'; categoryId: string }
  | { type: 'clear-category' }
  | { type: 'consume-focus' }
  | { type: 'clear-all' };

export const emptySearch: SearchState = {
  query: '',
  categoryId: null,
  shouldFocusQuery: false,
};

export function reduceSearch(
  state: SearchState,
  action: SearchAction,
): SearchState {
  switch (action.type) {
    case 'type-on-home':
      return {
        ...state,
        query: action.value,
        shouldFocusQuery: true,
      };
    case 'type-on-search':
      return {
        ...state,
        query: action.value,
        shouldFocusQuery: false,
      };
    case 'select-category':
      return {
        ...state,
        categoryId: action.categoryId,
      };
    case 'clear-category':
      return {
        ...state,
        categoryId: null,
      };
    case 'consume-focus':
      return {
        ...state,
        shouldFocusQuery: false,
      };
    case 'clear-all':
      return emptySearch;
  }
}
