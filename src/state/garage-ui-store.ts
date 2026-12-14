import { create } from 'zustand';

type GarageUiStore = {
  drawerOpen: boolean;
  view: 'list' | 'vin';
  expandedCarId: string | null;
  deleteCandidateId: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  showVinForm: () => void;
  showList: () => void;
  toggleExpanded: (carId: string) => void;
  askDelete: (carId: string) => void;
  cancelDelete: () => void;
  clearExpanded: (carId: string) => void;
};

export const useGarageUiStore = create<GarageUiStore>((set) => ({
  drawerOpen: false,
  view: 'list',
  expandedCarId: null,
  deleteCandidateId: null,
  openDrawer: () => set({ drawerOpen: true }),
  closeDrawer: () =>
    set({
      drawerOpen: false,
      view: 'list',
      expandedCarId: null,
      deleteCandidateId: null,
    }),
  showVinForm: () => set({ view: 'vin' }),
  showList: () => set({ view: 'list' }),
  toggleExpanded: (carId) =>
    set((state) => ({
      expandedCarId: state.expandedCarId === carId ? null : carId,
    })),
  askDelete: (carId) => set({ deleteCandidateId: carId }),
  cancelDelete: () => set({ deleteCandidateId: null }),
  clearExpanded: (carId) =>
    set((state) => ({
      expandedCarId: state.expandedCarId === carId ? null : state.expandedCarId,
    })),
}));
