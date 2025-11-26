import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "../types/types";

interface UserState {
  selectedUserId: number | null;
  setSelectedUserId: (userId: number | null) => void;
  selectUser: User | null;
  setUser: (user: User | null) => void;
}

const sessionStorageWrapper = {
  getItem: (name: string) => {
    const item = sessionStorage.getItem(name);
    return item ? JSON.parse(item) : null;
  },
  setItem: (name: string, value: any) => {
    sessionStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name: string) => {
    sessionStorage.removeItem(name);
  },
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      selectedUserId: null,
      setSelectedUserId: (userId) => set({ selectedUserId: userId }),
      selectUser: null,
      setUser: (user) => set({ selectUser: user }),
    }),
    {
      name: "user-store",
      storage: sessionStorageWrapper,
    }
  )
);
