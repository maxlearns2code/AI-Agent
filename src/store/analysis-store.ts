import { Analysis } from "@/lib/types";
import { create } from "zustand";

interface AnalysisState {
  analysis: Analysis | null;
  updateAnalysis: (analysis: Analysis) => void;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  analysis: null,

  updateAnalysis: (analysis) => set({ analysis }),
}));
