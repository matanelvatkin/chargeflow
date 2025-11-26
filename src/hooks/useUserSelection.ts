import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserSelectionState {
  selectedUserId: number | null;
  setSelectedUserId: (userId: number | null) => void;
}

export const useUserSelection = create<UserSelectionState>()(
  persist(
    (set) => ({
      selectedUserId: null,
      setSelectedUserId: (userId) => set({ selectedUserId: userId }),
    }),
    { name: "user-selection" }
  )
);