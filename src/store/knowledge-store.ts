import { Knowledge } from "@/lib/types";
import { create } from "zustand";

interface KnowledgeState {
  knowledge: Knowledge;
  updateKnowledge: (knowledge: Knowledge) => void;
}

export const useKnowledgeStore = create<KnowledgeState>((set) => ({
  knowledge: {
    primary: { category: "", items: [] },
    secondary: { category: "", items: [] },
    other: [],
  },

  updateKnowledge: (knowledge) => set({ knowledge }),
}));
