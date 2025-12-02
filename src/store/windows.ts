import { create } from 'zustand';

interface WindowState {
  id: number;
  title: string;
  content: React.ReactNode;
}

interface WindowsStore {
  windows: WindowState[];
  openWindow: (window: Omit<WindowState, 'id'>) => void;
  closeWindow: (id: number) => void;
}

let nextId = 0;

export const useWindowsStore = create<WindowsStore>((set) => ({
  windows: [],
  openWindow: (window) =>
    set((state) => ({
      windows: [...state.windows, { ...window, id: nextId++ }],
    })),
  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
    })),
}));
