import { create } from "zustand";

export const useFocus = create<{ id: string | null; pick: (id: string | null) => void }>((set) => ({
  id: null,
  pick: (id) => set({ id }),
}));
