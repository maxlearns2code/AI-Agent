import { Action } from "@/lib/types";
import { create } from "zustand";

interface ActionState {
  actions: Action[];
  updateActions: (actions: Action[]) => void;
}

export const useActionStore = create<ActionState>((set) => ({
  actions: [],

  updateActions: (actions) => set({ actions }),
}));
