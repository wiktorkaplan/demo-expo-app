import { create } from 'zustand';
import { emptySearch, reduceSearch, type SearchAction } from '@/domain/search';
import type { SearchState } from '@/domain/types';

type SearchStore = SearchState & {
  typeOnHome: (value: string) => void;
  typeOnSearch: (value: string) => void;
  selectCategory: (categoryId: string) => void;
  clearCategory: () => void;
  consumeFocus: () => void;
  clear: () => void;
};

function searchState(state: SearchStore): SearchState {
  return {
    query: state.query,
    categoryId: state.categoryId,
    shouldFocusQuery: state.shouldFocusQuery,
  };
}

function applySearch(action: SearchAction) {
  return (state: SearchStore): SearchState =>
    reduceSearch(searchState(state), action);
}

export const useSearchStore = create<SearchStore>((set) => ({
  ...emptySearch,
  typeOnHome: (value) => set(applySearch({ type: 'type-on-home', value })),
  typeOnSearch: (value) => set(applySearch({ type: 'type-on-search', value })),
  selectCategory: (categoryId) =>
    set(applySearch({ type: 'select-category', categoryId })),
  clearCategory: () => set(applySearch({ type: 'clear-category' })),
  consumeFocus: () => set(applySearch({ type: 'consume-focus' })),
  clear: () => set(applySearch({ type: 'clear-all' })),
}));
