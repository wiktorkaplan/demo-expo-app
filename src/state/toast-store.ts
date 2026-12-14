import { create } from 'zustand';

type ToastTone = 'success' | 'error' | 'warning';

type ToastStore = {
  message: string | null;
  tone: ToastTone;
  showToast: (message: string, tone?: 'success') => void;
  hideToast: () => void;
};

export const useToastStore = create<ToastStore>((set) => ({
  message: null,
  tone: 'success',
  showToast: (message, tone = 'success') => set({ message, tone }),
  hideToast: () => set({ message: null }),
}));
