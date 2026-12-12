import { create } from 'zustand';

type SheetStore = {
  productId: string | null;
  articleId: string | null;
  openProduct: (id: string) => void;
  openArticle: (id: string) => void;
  closeProduct: () => void;
  closeArticle: () => void;
  closeSheet: () => void;
};

export const useSheetStore = create<SheetStore>((set) => ({
  productId: null,
  articleId: null,
  openProduct: (id) => set({ productId: id, articleId: null }),
  openArticle: (id) => set({ articleId: id, productId: null }),
  closeProduct: () => set({ productId: null }),
  closeArticle: () => set({ articleId: null }),
  closeSheet: () => set({ productId: null, articleId: null }),
}));
